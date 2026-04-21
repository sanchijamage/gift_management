import { useEffect } from 'react';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose && onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  const bgClass =
    type === 'error'
      ? 'bg-red-100 text-red-700 border-red-200'
      : 'bg-pastelPink text-deepPlum border-pastelPink';

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div
        className={`rounded-xl border px-4 py-2 shadow-soft text-sm ${bgClass}`}
      >
        {message}
      </div>
    </div>
  );
};

export default Toast;

