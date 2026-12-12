import { useEffect, useRef } from "react";
import { track } from "@/lib/plannerv3/analytics";

export default function ProModal({ open, onClose, onPro }: { open: boolean; onClose: () => void; onPro: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const pro = useRef(false);

  useEffect(() => {
    if (open && !ref.current?.open) ref.current?.showModal();
  }, [open]);

  const closed = () => {
    track("pro_modal_action", { action: pro.current ? "conocer_pro" : "cerrar" });
    if (pro.current) onPro();
    pro.current = false;
    onClose();
  };

  return (
    // El <dialog> nativo atrapa el foco, cierra con Escape y devuelve el foco al botón.
    <dialog ref={ref} className="modal" aria-modal="true" aria-labelledby="pv3-mt" onClose={closed}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      <div className="in">
        <h2 id="pv3-mt">Exportar en PDF es parte de Viajero Pro</h2>
        <p className="soft">Llévate tu itinerario y planifica rutas más completas.</p>
        <div className="price">US$ 19,90 <span>por viaje</span></div>
        <ul><li>Exportación en PDF</li><li>Optimización de rutas e itinerarios multidestino</li><li>Asistente con IA</li></ul>
        <div className="saverow">
          <button type="button" className="btn primary" onClick={() => ref.current?.close()}>Seguir gratis</button>
          <button type="button" className="btn ghost" onClick={() => { pro.current = true; ref.current?.close(); }}>Conocer Pro</button>
        </div>
      </div>
    </dialog>
  );
}
