import { useState, useCallback } from 'react';
import type { ToastState } from '../types/muscle';

export const useToast = () => {
  const [toast, setToast] = useState<ToastState>({
    message: '',
    visible: false,
  });

  const showToast = useCallback((message: string, duration = 3000) => {
    setToast({ message, visible: true });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, duration);
  }, []);

  return { toast, showToast };
};
