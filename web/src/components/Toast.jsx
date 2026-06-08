function Toast({ toasts }) {
  if (!toasts.length) return null;

  const colorMap = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-yellow-500'
  };

  return (
    <div className="fixed bottom-5 right-5 flex flex-col gap-2 z-50">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`${colorMap[toast.type] || colorMap.info} text-white px-4 py-3 rounded-lg shadow-lg text-sm max-w-xs`}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}

export default Toast;
