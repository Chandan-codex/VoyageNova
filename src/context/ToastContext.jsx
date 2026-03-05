import { createContext, useCallback, useMemo, useState } from "react";

export const ToastContext = createContext(null);

let idCounter = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    ({ title, description, variant = "default", duration = 3500 }) => {
      const id = ++idCounter;
      const toast = { id, title, description, variant };
      setToasts((prev) => [...prev, toast]);
      if (duration > 0) {
        setTimeout(() => removeToast(id), duration);
      }
    },
    [removeToast],
  );

  const value = useMemo(
    () => ({
      showToast,
    }),
    [showToast],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 sm:justify-end">
        <div className="flex w-full max-w-sm flex-col gap-2">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`pointer-events-auto rounded-lg border px-3 py-2 text-sm shadow-lg backdrop-blur ${
                toast.variant === "destructive"
                  ? "border-destructive/40 bg-destructive/10 text-destructive"
                  : "border-border bg-background/95 text-foreground"
              }`}
            >
              {toast.title && (
                <p className="font-medium">{toast.title}</p>
              )}
              {toast.description && (
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {toast.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </ToastContext.Provider>
  );
}

