import React, { useState, useEffect } from 'react';

interface ToastInfo {
  id: number;
  amount: number;
  reason: string;
}

export const XpToast: React.FC = () => {
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  useEffect(() => {
    const handleShowToast = (event: Event) => {
      const customEvent = event as CustomEvent;
      const { amount, reason } = customEvent.detail || {};
      if (!amount || amount <= 0) return;
      
      const newToast: ToastInfo = { id: Date.now() + Math.random(), amount, reason: reason || 'Cosmic Reward' };
      
      setToasts(prev => [...prev, newToast]);

      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== newToast.id));
      }, 3500);
    };

    window.addEventListener('show-xp-toast', handleShowToast);
    return () => window.removeEventListener('show-xp-toast', handleShowToast);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-[100] space-y-2 w-full max-w-xs">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className="xp-toast-enter flex items-center gap-3 px-4 py-2 bg-slate-800 text-white rounded-lg shadow-lg border border-amber-500/50"
          role="status"
          aria-live="polite"
        >
          <span className="font-bold text-amber-400">+{toast.amount} XP</span>
          <span className="text-sm text-slate-300 truncate">{toast.reason}</span>
        </div>
      ))}
    </div>
  );
};
