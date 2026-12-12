import { useEffect } from "react";

export default function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDone, 6000);
    return () => clearTimeout(timer);
  }, [message, onDone]);
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-3 bottom-4 z-50 flex justify-center">
      {message && <p className="max-w-md rounded-xl bg-brand-dark px-4 py-3 text-sm font-semibold text-white shadow-lg break-all">{message}</p>}
    </div>
  );
}
