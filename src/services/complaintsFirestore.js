import {
  collection,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from 'config/firebase';
import { migrateComplaint } from 'utils/complaintHelpers';
import {
  deleteComplaintAttachments,
  uploadComplaintAttachments,
} from './complaintAttachments';

export const COMPLAINTS_COLLECTION = 'complaints';

function complaintsRef(workspaceId) {
  return collection(db, 'workspaces', workspaceId, COMPLAINTS_COLLECTION);
}

function complaintDoc(workspaceId, id) {
  return doc(complaintsRef(workspaceId), id);
}

function prepareForFirestore(complaint) {
  const data = migrateComplaint(complaint);
  delete data.complaintType;
  return data;
}

export function subscribeComplaints(workspaceId, onData, onError) {
  if (!isFirebaseConfigured || !db || !workspaceId) {
    onData([]);
    return () => {};
  }

  const q = query(complaintsRef(workspaceId), orderBy('updatedAt', 'desc'));

  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) =>
        migrateComplaint({ id: d.id, ...d.data() }),
      );
      onData(items);
    },
    (err) => onError?.(err),
  );
}


export async function createComplaint(workspaceId, complaint) {
  if (!isFirebaseConfigured || !db || !workspaceId) {
    throw new Error('Firestore is not configured.');
  }

  const id = complaint.id || `CMP-${Date.now().toString().slice(-6)}`;
  const withAttachments = {
    ...complaint,
    id,
    attachments: await uploadComplaintAttachments(workspaceId, id, complaint.attachments || []),
    investigationAttachments: await uploadComplaintAttachments(
      workspaceId,
      `${id}/investigation`,
      complaint.investigationAttachments || [],
    ),
  };

  const payload = prepareForFirestore(withAttachments);
  await setDoc(complaintDoc(workspaceId, id), payload);
  return migrateComplaint(payload);
}

export async function patchComplaint(workspaceId, id, updates) {
  if (!isFirebaseConfigured || !db || !workspaceId) {
    throw new Error('Firestore is not configured.');
  }

  const payload = { ...updates, updatedAt: new Date().toISOString() };

  if (updates.attachments) {
    payload.attachments = await uploadComplaintAttachments(workspaceId, id, updates.attachments);
  }

  if (updates.investigationAttachments) {
    payload.investigationAttachments = await uploadComplaintAttachments(
      workspaceId,
      `${id}/investigation`,
      updates.investigationAttachments,
    );
  }

  if (updates.status) {
    payload.status = migrateComplaint({ status: updates.status }).status;
  }

  delete payload.complaintType;
  delete payload.id;

  await updateDoc(complaintDoc(workspaceId, id), payload);
  return payload;
}

export async function removeComplaint(workspaceId, id, existing) {
  if (!isFirebaseConfigured || !db || !workspaceId) {
    throw new Error('Firestore is not configured.');
  }

  await deleteComplaintAttachments(workspaceId, [
    ...(existing?.attachments || []),
    ...(existing?.investigationAttachments || []),
  ]);
  await deleteDoc(complaintDoc(workspaceId, id));
}
