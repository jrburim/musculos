import React from 'react';
import type { ToastState } from '../../types/muscle';

interface ToastProps {
  toast: ToastState;
}

export const Toast: React.FC<ToastProps> = ({ toast }) => {
  if (!toast.visible) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 animate-toast-in">
      <div className="bg-gray-800 text-white px-6 py-3 rounded-lg shadow-xl">
        <p className="text-sm font-medium">{toast.message}</p>
      </div>
    </div>
  );
};
