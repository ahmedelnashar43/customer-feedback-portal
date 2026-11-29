import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useAuth } from './AuthContext';
import {
  buildUserActivityEntries,
  loadPersistedUserActivity,
  persistUserActivity,
  sortUserActivityEntries,
} from 'utils/userActivityUtils';

const UserActivityContext = createContext(null);

export function UserActivityProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [userActivity, setUserActivity] = useState(() => loadPersistedUserActivity(user?.uid));

  useEffect(() => {
    persistUserActivity(user?.uid, userActivity);
  }, [user?.uid, userActivity]);

  useEffect(() => {
    if (!isAuthenticated || !user?.email) return;

    const updateActivity = () => {
      const now = Date.now();
      setUserActivity((prev) => buildUserActivityEntries(prev, user, now));
    };

    updateActivity();

    const events = ['mousedown', 'keydown', 'scroll', 'touchstart'];
    const handleActivity = () => {
      updateActivity();
    };

    events.forEach((event) => {
      document.addEventListener(event, handleActivity);
    });

    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, handleActivity);
      });
    };
  }, [isAuthenticated, user?.email, user?.displayName, user?.role, user?.uid]);

  useEffect(() => {
    const normalizedEntries = Object.values(userActivity);
    const sortedUsers = sortUserActivityEntries(normalizedEntries);
    setOnlineUsers(sortedUsers.filter((entry) => entry.status === 'online'));
  }, [userActivity]);

  const getOnlineUsers = useCallback(() => {
    return onlineUsers;
  }, [onlineUsers]);

  const getUserActivity = useCallback((email) => {
    return userActivity[email] || null;
  }, [userActivity]);

  const getAllUserActivity = useCallback(() => {
    return userActivity;
  }, [userActivity]);

  return (
    <UserActivityContext.Provider
      value={{
        onlineUsers,
        userActivity,
        getOnlineUsers,
        getUserActivity,
        getAllUserActivity,
      }}
    >
      {children}
    </UserActivityContext.Provider>
  );
}

export function useUserActivity() {
  const context = useContext(UserActivityContext);
  if (!context) {
    throw new Error('useUserActivity must be used within UserActivityProvider');
  }
  return context;
}
