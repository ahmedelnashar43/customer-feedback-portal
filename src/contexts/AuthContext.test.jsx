import { act, renderHook } from '@testing-library/react';
import { GoogleAuthProvider, getRedirectResult, onIdTokenChanged, signInWithPopup, signInWithRedirect } from 'firebase/auth';
import { AuthProvider, useAuth } from './AuthContext';

jest.mock('config/firebase', () => ({ auth: {}, isFirebaseConfigured: true }));
jest.mock('firebase/auth', () => ({
  GoogleAuthProvider: jest.fn(),
  getRedirectResult: jest.fn(),
  onIdTokenChanged: jest.fn(),
  signInWithPopup: jest.fn(),
  signInWithRedirect: jest.fn(),
}));

beforeEach(() => {
  GoogleAuthProvider.mockImplementation(() => ({ setCustomParameters: jest.fn() }));
  getRedirectResult.mockResolvedValue(null);
  onIdTokenChanged.mockReturnValue(() => {});
});

test('continues in the same tab when the browser blocks the Google popup', async () => {
  signInWithPopup.mockRejectedValueOnce({ code: 'auth/popup-blocked' });
  signInWithRedirect.mockResolvedValueOnce();
  const { result } = renderHook(useAuth, { wrapper: AuthProvider });

  await act(async () => {
    await expect(result.current.loginWithGoogle()).resolves.toEqual({ redirecting: true });
  });

  expect(signInWithRedirect).toHaveBeenCalledTimes(1);
  expect(getRedirectResult).toHaveBeenCalledTimes(1);
});

test('does not redirect after the user closes Google sign-in', async () => {
  signInWithPopup.mockRejectedValueOnce({ code: 'auth/popup-closed-by-user' });
  const { result } = renderHook(useAuth, { wrapper: AuthProvider });

  await act(async () => {
    await expect(result.current.loginWithGoogle()).resolves.toEqual({
      success: false,
      error: 'Sign-in was cancelled.',
    });
  });

  expect(signInWithRedirect).not.toHaveBeenCalled();
});
