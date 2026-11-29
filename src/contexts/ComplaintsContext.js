import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { USER_ROLES } from 'utils/rolePermissions';
import { isFirebaseConfigured } from 'config/firebase';
import { buildComplaintEditHistory, migrateComplaint } from 'utils/complaintHelpers';
import {
  createComplaint,
  patchComplaint,
  removeComplaint,
  subscribeComplaints,
} from 'services/complaintsFirestore';

const ComplaintsContext = createContext(null);

export function ComplaintsProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncError, setSyncError] = useState(null);

  useEffect(() => {
    if (!isFirebaseConfigured || !isAuthenticated || user?.role === USER_ROLES.CUSTOMER_CARE) {
      setComplaints([]);
      setLoading(false);
      setSyncError(null);
      return undefined;
    }

    setLoading(true);
    setSyncError(null);

    return subscribeComplaints(
      user.uid,
      (items) => {
        setComplaints(items);
        setLoading(false);
        setSyncError(null);
      },
      (err) => {
        console.error('Firestore sync error:', err);
        setSyncError(
          err.code === 'permission-denied'
            ? 'Permission denied. Deploy firestore.rules from the project root in Firebase Console.'
            : err.message || 'Could not load complaints from Firestore.',
        );
        setLoading(false);
      },
    );
  }, [isAuthenticated, user?.uid, user?.role]);

  const addComplaint = async (data) => {
    const id = `CMP-${Date.now().toString().slice(-6)}`;
    const now = new Date().toISOString();
    const complaint = migrateComplaint({
      id,
      ...data,
      status: 'pending',
      rootCause: '',
      investigationOutcome: '',
      investigationNotes: '',
      correctiveAction: '',
      attachments: data.attachments || [],
      investigationAttachments: [],
      investigatedBy: '',
      investigatedAt: '',
      receivedAt: data.receivedAt ? new Date(data.receivedAt).toISOString() : now,
      updatedAt: now,
      createdBy: user?.email || user?.username || 'unknown',
      editHistory: [
        {
          changedAt: now,
          changedBy: data.customerCareAgent || user?.displayName || user?.email || user?.username || 'unknown',
          summary: 'Complaint registered from intake form.',
          changedFields: ['customerCareAgent', 'customerName', 'description'],
        },
      ],
    });

    try {
      const saved = await createComplaint(user?.uid, complaint);
      
      
      return { success: true, complaint: saved };
    } catch (err) {
      console.error('Add complaint failed:', err);
      
      // Provide more specific error messages
      let userMessage = err.message || 'Failed to save complaint to Firestore.';
      
      if (err.message?.includes('Upload timeout')) {
        userMessage = 'File upload took too long. Please check your internet connection and try again with smaller files.';
      } else if (/CORS|cross-origin|preflight|net::ERR_FAILED|Access-Control/i.test(err.message)) {
        userMessage = 'Upload blocked by CORS policy. Please allow http://localhost:3001 in your Firebase Storage bucket CORS configuration.';
      } else if (err.message?.includes('storage/unauthenticated')) {
        userMessage = 'Authentication failed. Please log in again.';
      } else if (err.message?.includes('storage/unauthorized')) {
        userMessage = 'Permission denied. Please contact the administrator.';
      } else if (err.message?.includes('storage/quota-exceeded')) {
        userMessage = 'Storage quota exceeded. Please contact the administrator.';
      }
      
      return {
        success: false,
        error: userMessage,
      };
    }
  };

  const updateComplaint = async (id, updates) => {
    try {
      const current = complaints.find((item) => item.id === id);
      const actor =
        updates.investigatedBy ||
        updates.customerCareAgent ||
        user?.displayName ||
        user?.email ||
        user?.username ||
        'unknown';
      const editHistory = buildComplaintEditHistory(current, updates, actor);
      await patchComplaint(user?.uid, id, {
        ...updates,
        editHistory,
        updatedAt: new Date().toISOString(),
      });
      return { success: true };
    } catch (err) {
      console.error('Update complaint failed:', err);
      return {
        success: false,
        error: err.message || 'Failed to update complaint in Firestore.',
      };
    }
  };

  const deleteComplaint = async (id) => {
    try {
      const result = await updateComplaint(id, { isDeleted: true, status: 'voided' });
      return result;
    } catch (err) {
      console.error('Delete complaint failed:', err);
      return {
        success: false,
        error: err.message || 'Failed to delete complaint from Firestore.',
      };
    }
  };

  const restoreComplaint = async (id) => {
    const existing = complaints.find((c) => c.id === id);
    try {
      const nextStatus = existing?.status === 'voided' ? 'pending' : existing?.status || 'pending';
      const result = await updateComplaint(id, {
        isDeleted: false,
        status: nextStatus,
      });
      return result;
    } catch (err) {
      console.error('Restore complaint failed:', err);
      return {
        success: false,
        error: err.message || 'Failed to restore complaint in Firestore.',
      };
    }
  };

  const deleteComplaintPermanently = async (id) => {
    const existing = complaints.find((c) => c.id === id);
    if (!existing) {
      return { success: false, error: 'Complaint not found.' };
    }

    try {
      await removeComplaint(user?.uid, id, existing);
      return { success: true };
    } catch (err) {
      console.error('Permanent delete failed:', err);
      return {
        success: false,
        error: err.message || 'Failed to permanently delete complaint.',
      };
    }
  };

  return (
    <ComplaintsContext.Provider
      value={{
        complaints,
        loading,
        syncError,
        addComplaint,
        updateComplaint,
        deleteComplaint,
        restoreComplaint,
        deleteComplaintPermanently,
      }}
    >
      {children}
    </ComplaintsContext.Provider>
  );
}

export function useComplaints() {
  const ctx = useContext(ComplaintsContext);
  if (!ctx) throw new Error('useComplaints must be used within ComplaintsProvider');
  return ctx;
}
