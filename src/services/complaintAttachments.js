import { ref, uploadBytes, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage, isFirebaseConfigured } from 'config/firebase';

// Overall upload timeout and inactivity timeout
const UPLOAD_TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes per file
const UPLOAD_INACTIVITY_MS = 60 * 1000; // 60 seconds of no progress (increased)
const UPLOAD_MAX_RETRIES = 2; // number of automatic retries on stall

async function dataUrlToBlob(dataUrl) {
  // Prefer using fetch for data URL -> blob conversion (more reliable)
  try {
    if (typeof fetch === 'function') {
      const res = await fetch(dataUrl);
      if (!res.ok) throw new Error(`Fetch failed with status ${res.status}`);
      return await res.blob();
    }

    // Fallback for environments without fetch (older browsers / SSR)
    const [header, body] = dataUrl.split(',');
    if (!body) throw new Error('Invalid data URL format');
    const mime = header.match(/:(.*?);/)?.[1] || 'application/octet-stream';
    const binary = atob(body);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Blob([bytes], { type: mime });
  } catch (err) {
    throw new Error(`Failed to process file: ${err.message}`);
  }
}

function safeFileName(name) {
  return (name || 'file').replace(/[/\\?%*:|"<>]/g, '_');
}

function uploadWithTimeout(promise, timeoutMs) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(
        () => reject(new Error(`Upload timeout (${timeoutMs}ms exceeded)`)),
        timeoutMs,
      ),
    ),
  ]);
}

async function uploadBytesFallback(storageRef, blob, metadata = {}) {
  try {
    await uploadWithTimeout(
      uploadBytes(storageRef, blob, metadata),
      UPLOAD_TIMEOUT_MS,
    );
  } catch (firstError) {
    try {
      await uploadWithTimeout(
        uploadBytes(storageRef, blob, metadata),
        UPLOAD_TIMEOUT_MS,
      );
    } catch (retryError) {
      throw retryError;
    }
  }
}

function uploadResumableWithActivityTimeout(
  storageRef,
  blob,
  metadata = {},
  overallTimeout = UPLOAD_TIMEOUT_MS,
  inactivityTimeout = UPLOAD_INACTIVITY_MS,
  maxRetries = UPLOAD_MAX_RETRIES,
) {
  return new Promise((resolve, reject) => {
    let finished = false;
    const startTime = Date.now();
    let attempts = 0;

    const overallTimer = setTimeout(() => {
      if (finished) return;
      finished = true;
      reject(new Error(`Upload timeout (${overallTimeout}ms exceeded)`));
    }, overallTimeout);

    const tryUpload = () => {
      if (finished) return;
      attempts += 1;
      const uploadTask = uploadBytesResumable(storageRef, blob, metadata);
      let lastProgressAt = Date.now();

      // Debug: log upload start
      try {
        // eslint-disable-next-line no-console
        console.debug('[upload] start', { path: storageRef.fullPath || storageRef._location?.path_ });
      } catch (e) {}

      const inactivityChecker = setInterval(() => {
        if (finished) return;
        if (Date.now() - lastProgressAt > inactivityTimeout) {
          clearInterval(inactivityChecker);
          // If we have retries left and overall time allows, retry the upload
          if (!finished && attempts <= maxRetries && Date.now() - startTime < overallTimeout - 1000) {
            try {
              uploadTask.cancel();
            } catch (e) {
              // ignore
            }
            // small backoff before retrying
            setTimeout(() => {
              tryUpload();
            }, 1000 * attempts);
            return;
          }

          if (!finished) {
            finished = true;
            clearTimeout(overallTimer);
            reject(new Error(`Upload stalled (no progress for ${inactivityTimeout}ms)`));
          }
        }
      }, Math.max(1000, Math.floor(inactivityTimeout / 3)));

      uploadTask.on(
        'state_changed',
        (snapshot) => {
          // update last progress timestamp on any progress
          lastProgressAt = Date.now();
          try {
            const progress = snapshot.totalBytes ? Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100) : null;
            // eslint-disable-next-line no-console
            console.debug('[upload] progress', { path: storageRef.fullPath || storageRef._location?.path_, state: snapshot.state, bytesTransferred: snapshot.bytesTransferred, totalBytes: snapshot.totalBytes, progress });
          } catch (e) {}
        },
        (error) => {
          clearInterval(inactivityChecker);
          if (finished) return;
          // Debug: log error
          try {
            // eslint-disable-next-line no-console
            console.error('[upload] error', { path: storageRef.fullPath || storageRef._location?.path_, message: error?.message });
          } catch (e) {}
          // If a retryable network error occurs, attempt retry
          const retryable = /network|timeout|ENOTFOUND|ECONNRESET|ECONNABORTED/i.test(error?.message || '');
          if (!finished && attempts <= maxRetries && retryable && Date.now() - startTime < overallTimeout - 1000) {
            try {
              uploadTask.cancel();
            } catch (e) {}
            setTimeout(() => tryUpload(), 1000 * attempts);
            return;
          }

          finished = true;
          clearTimeout(overallTimer);
          reject(error);
        },
        () => {
          clearInterval(inactivityChecker);
          if (finished) return;
          // Debug: log success
          try {
            // eslint-disable-next-line no-console
            console.debug('[upload] finished', { path: storageRef.fullPath || storageRef._location?.path_ });
          } catch (e) {}
          finished = true;
          clearTimeout(overallTimer);
          resolve();
        },
      );
    };

    tryUpload();
  });
}

export async function uploadComplaintAttachments(workspaceId, complaintId, attachments = []) {
  if (!isFirebaseConfigured || !storage) {
    if (attachments.length) {
      throw new Error('Firebase Storage is not configured. Attachments cannot be uploaded.');
    }
    return attachments.map(stripDataUrl);
  }

  if (!attachments.length) {
    return [];
  }

  const uploaded = await Promise.allSettled(
    attachments.map(async (file) => {
      // Skip files that are already uploaded
      if (file.url && !file.dataUrl && !file.file) {
        return stripTransientAttachmentFields(file);
      }
      if (!file.dataUrl && !file.file) {
        return stripTransientAttachmentFields(file);
      }

      try {
        const path = `workspaces/${workspaceId}/complaints/${complaintId}/${file.id}_${safeFileName(file.name)}`;
        const storageRef = ref(storage, path);
        const blob = file.file || (await dataUrlToBlob(file.dataUrl));

        // Upload using resumable upload with activity/inactivity detection
        try {
          await uploadResumableWithActivityTimeout(
            storageRef,
            blob,
            { contentType: file.type || blob.type },
            UPLOAD_TIMEOUT_MS,
            UPLOAD_INACTIVITY_MS,
          );
        } catch (uploadError) {
          // If resumable stalls or fails, fallback to direct upload in case the issue is client upload path compatibility.
          try {
            // eslint-disable-next-line no-console
            console.warn('[upload] resumable upload failed, attempting direct upload fallback', { path: storageRef.fullPath || storageRef._location?.path_, error: uploadError?.message });
            await uploadBytesFallback(storageRef, blob, { contentType: file.type || blob.type });
          } catch (fallbackError) {
            throw fallbackError;
          }
        }

        // Get download URL (allow generous timeout)
        const url = await uploadWithTimeout(
          getDownloadURL(storageRef),
          UPLOAD_TIMEOUT_MS,
        );

        return {
          id: file.id,
          name: file.name,
          size: file.size,
          type: file.type,
          url,
          storagePath: path,
          uploadedAt: file.uploadedAt || new Date().toISOString(),
        };
      } catch (err) {
        console.error(`Failed to upload ${file.name}:`, err);
        const message = err.message || '';
        const corsRelated = /CORS|cross-origin|preflight|net::ERR_FAILED|Access-Control/i.test(message);
        const errorMessage = corsRelated
          ? `${file.name}: Upload blocked by CORS policy. Add http://localhost:3001 to your Firebase Storage CORS configuration.`
          : `${file.name}: ${message}`;
        throw new Error(errorMessage);
      }
    }),
  );

  // Separate successes and failures
  const results = [];
  const errors = [];
  
  uploaded.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      results.push(result.value);
    } else {
      errors.push(result.reason?.message || `Failed to upload ${attachments[index].name}`);
    }
  });

  if (errors.length) {
    const errorMsg = errors.join('; ');
    throw new Error(`File upload failed: ${errorMsg}`);
  }

  return results;
}

export function stripTransientAttachmentFields(file) {
  if (!file) return file;
  const { dataUrl, file: fileRef, ...rest } = file;
  return rest;
}

export function stripDataUrl(file) {
  if (!file) return file;
  const { dataUrl, file: fileRef, ...rest } = file;
  return rest;
}

export async function deleteComplaintAttachments(workspaceId, attachments = []) {
  if (!isFirebaseConfigured || !storage) return;

  await Promise.all(
    attachments
      .filter((a) => a.storagePath?.startsWith(`workspaces/${workspaceId}/complaints/`))
      .map((a) => deleteObject(ref(storage, a.storagePath)).catch(() => {})),
  );
}
