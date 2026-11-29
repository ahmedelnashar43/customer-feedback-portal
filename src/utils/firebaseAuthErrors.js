const MESSAGES = {
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/user-disabled': 'This account has been disabled. Contact your administrator.',
  'auth/user-not-found': 'No account found with this email.',
  'auth/wrong-password': 'Incorrect password. Please try again.',
  'auth/invalid-credential': 'Invalid email or password.',
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/weak-password': 'Password must be at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Please wait and try again.',
  'auth/web-storage-unsupported': 'This browser blocks the storage required for Google sign-in. Open the app in your regular browser or sign in with email.',
  'auth/unauthorized-domain': 'Google sign-in is unavailable on this address. Use an authorized app address or sign in with email.',
  'auth/popup-closed-by-user': 'Sign-in was cancelled.',
  'auth/network-request-failed': 'Network error. Check your connection.',
  'auth/operation-not-allowed': 'This sign-in method is not enabled in Firebase.',
};

export function getAuthErrorMessage(error) {
  if (!error) return 'Something went wrong. Please try again.';
  if (error.code && MESSAGES[error.code]) return MESSAGES[error.code];
  return error.message || 'Authentication failed.';
}
