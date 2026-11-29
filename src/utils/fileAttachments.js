export const MAX_ATTACHMENTS = 5;
export const MAX_FILE_BYTES = 5 * 1024 * 1024;

export const ACCEPTED_FILE_TYPES = {
  'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.gif'],
  'application/pdf': ['.pdf'],
  'application/msword': ['.doc'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': [
    '.docx',
  ],
};

export function formatFileSize(bytes) {
  if (!bytes && bytes !== 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export async function filesToAttachments(files, existing = []) {
  const room = MAX_ATTACHMENTS - existing.length;
  if (room <= 0) return { attachments: existing, errors: ['Maximum files reached.'] };

  const errors = [];
  const added = [];

  for (const file of files.slice(0, room)) {
    if (file.size > MAX_FILE_BYTES) {
      errors.push(`${file.name} exceeds 5 MB.`);
      continue;
    }

    added.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      name: file.name,
      size: file.size,
      type: file.type,
      file,
      uploadedAt: new Date().toISOString(),
    });
  }

  return { attachments: [...existing, ...added], errors };
}
