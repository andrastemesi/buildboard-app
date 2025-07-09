import React, { createContext, useContext, useState } from 'react';
import Toast from '../components/Shared/Toast';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const hideToast = () => {
    setToast(null);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && <Toast message={toast.message} type={toast.type} onHide={hideToast} />}
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
