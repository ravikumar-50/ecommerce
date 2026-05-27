import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const { showToast } = useToast();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="relative">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          <div className="mt-4 text-slate-500 font-medium text-sm text-center">Loading Admin...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== 'admin') {
    // We defer toast to avoid calling state during render
    setTimeout(() => {
      showToast('Access denied: Admin role required.', 'error');
    }, 0);
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;
