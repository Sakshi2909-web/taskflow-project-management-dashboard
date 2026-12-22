import { CheckCircle2, AlertTriangle } from 'lucide-react';

export default function ToastContainer({ toasts }) {
  if (!toasts.length) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast ${toast.type || 'success'}`}>
          {toast.type === 'error' ? (
            <AlertTriangle size={17} color="#F87171" />
          ) : (
            <CheckCircle2 size={17} color="#34D399" />
          )}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
