import { addDoc, collection, doc, setDoc, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { db } from 'config/firebase';

const COLLECTION = 'public_submissions';

function submissionsRef(workspaceId) {
  return collection(db, 'workspaces', workspaceId, COLLECTION);
}

export async function enablePublicIntake(workspaceId) {
  await setDoc(doc(db, 'workspaces', workspaceId), { intakeEnabled: true });
}

export async function savePublicSubmission(workspaceId, payload) {
  if (!db || !workspaceId) throw new Error('The feedback service is unavailable.');
  await addDoc(submissionsRef(workspaceId), { ...payload, createdAt: serverTimestamp() });
}

export function subscribePublicSubmissions(workspaceId, onData, onError) {
  if (!db || !workspaceId) return () => {};
  const submissions = query(submissionsRef(workspaceId), orderBy('createdAt', 'desc'));
  return onSnapshot(submissions, (snapshot) => {
    onData(snapshot.docs.map((document) => {
      const data = document.data();
      return { ...data, id: document.id, receivedAt: data.createdAt?.toDate().toISOString() || '' };
    }));
  }, onError);
}
