import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getRedirectResult,
  onIdTokenChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from 'config/firebase';
import { getAuthErrorMessage } from 'utils/firebaseAuthErrors';
import { mapFirebaseUser } from 'utils/mapFirebaseUser';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [googleRedirectError, setGoogleRedirectError] = useState('');

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return undefined;
    }

    let active = true;
    const unsubscribe = onIdTokenChanged(auth, (firebaseUser) => {
      setUser(mapFirebaseUser(firebaseUser));
      setLoading(false);
    });

    getRedirectResult(auth).catch((error) => {
      if (active) setGoogleRedirectError(getAuthErrorMessage(error));
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const authenticateWithEmail = async (method, email, password) => {
    if (!isFirebaseConfigured || !auth) {
      return {
        success: false,
        error: 'Firebase is not configured. Add keys to your .env file (see .env.example).',
      };
    }

    try {
      const { user: firebaseUser } = await method(auth, email.trim(), password);
      setUser(mapFirebaseUser(firebaseUser));
      return { success: true };
    } catch (err) {
      return { success: false, error: getAuthErrorMessage(err) };
    }
  };

  const loginWithGoogle = async () => {
    if (!isFirebaseConfigured || !auth) {
      return {
        success: false,
        error: 'Firebase is not configured. Add keys to your .env file (see .env.example).',
      };
    }

    setGoogleRedirectError('');
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    try {
      const { user: firebaseUser } = await signInWithPopup(auth, provider);
      setUser(mapFirebaseUser(firebaseUser));
      return { success: true };
    } catch (error) {
      if (error.code !== 'auth/popup-blocked') {
        return { success: false, error: getAuthErrorMessage(error) };
      }

      try {
        await signInWithRedirect(auth, provider);
        return { redirecting: true };
      } catch (redirectError) {
        return { success: false, error: getAuthErrorMessage(redirectError) };
      }
    }
  };

  const logout = async () => {
    if (auth) {
      await signOut(auth);
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        isFirebaseConfigured,
        login: (email, password) => authenticateWithEmail(signInWithEmailAndPassword, email, password),
        register: (email, password) => authenticateWithEmail(createUserWithEmailAndPassword, email, password),
        loginWithGoogle,
        googleRedirectError,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
