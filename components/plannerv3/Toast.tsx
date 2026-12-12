import { useEffect } from "react";
import type { ToastData } from "./usePlanner";

export default function Toast({ toast, onClose }: { toast: ToastData | null; onClose: () => void }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 6000);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  // La región viva existe siempre para que los avisos se anuncien.
  return (
    <div role="status">
      {toast && (
        <div className="toast">
          <span>{toast.message}</span>
          {toast.undo && <button type="button" onClick={() => { toast.undo?.(); onClose(); }}>Deshacer</button>}
        </div>
      )}
    </div>
  );
}
