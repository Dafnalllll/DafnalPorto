import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { CheckCircle2, X } from "lucide-react";
import { ToastContext } from "./toastContext";

export default function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timeoutRef = useRef(null);

  const showToast = useCallback((message, type = "success") => {
    window.clearTimeout(timeoutRef.current);
    setToast({ message, type, id: Date.now() });
    timeoutRef.current = window.setTimeout(() => setToast(null), 3600);
  }, []);

  const dismissToast = useCallback(() => {
    window.clearTimeout(timeoutRef.current);
    setToast(null);
  }, []);

  useEffect(
    () => () => window.clearTimeout(timeoutRef.current),
    []
  );

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && (
        <div className="global-toast-positioner" aria-live="polite" aria-atomic="true">
          <div
            key={toast.id}
            role={toast.type === "error" ? "alert" : "status"}
            className={`global-toast global-toast--${toast.type}`}
          >
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="min-w-0 flex-1 text-sm font-medium">{toast.message}</p>
            <button
              type="button"
              onClick={dismissToast}
              className="rounded-md p-1 opacity-70 transition hover:bg-[var(--surface-raised)] hover:opacity-100"
              aria-label="Tutup notifikasi"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
}
