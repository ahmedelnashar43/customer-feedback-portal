import { USER_ROLES } from './rolePermissions';

export function mapFirebaseUser(firebaseUser) {
  if (!firebaseUser) return null;

  const email = firebaseUser.email || '';
  const localPart = email.split('@')[0] || 'user';

  return {
    uid: firebaseUser.uid,
    email,
    displayName: firebaseUser.displayName || localPart,
    username: localPart,
    photoURL: firebaseUser.photoURL || null,
    role: USER_ROLES.CUSTOMER_SERVICE,
  };
}
