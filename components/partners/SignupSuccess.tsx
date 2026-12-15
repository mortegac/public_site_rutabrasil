import { forwardRef } from "react";
import type { SignupKind } from "@/lib/signup";

const icon = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

// Pantalla posterior al envío: icono de celebración a la izquierda, mensaje a la derecha.
const SignupSuccess = forwardRef<HTMLDivElement, { kind: SignupKind }>(function SignupSuccess({ kind }, ref) {
  const program = kind === "partner" ? "RutaPartners" : "RutaBusiness";
  return (
    <div ref={ref} tabIndex={-1} role="status" className="flex flex-col items-center gap-6 rounded-2xl border border-sand-dark bg-white p-6 text-ink sm:flex-row sm:items-start sm:p-10">
      <div className="grid h-28 w-28 shrink-0 place-items-center rounded-full bg-[#e3f1ea] text-brand sm:h-36 sm:w-36">
        {/* Cotillón (party popper) */}
        <svg viewBox="0 0 24 24" width="64" height="64" {...icon}>
          <path d="M4 20 8.5 8.5l7 7L4 20Z" />
          <path d="M8.5 8.5 11 11M5.8 15.2l3 3" />
          <path d="M14 4v2M19 9h2M17.5 5.5 19 4M15 10l2.5-2.5" />
          <path d="M13 2.5c0 1.2 1 1.7 1 3M20 12.5c-1.2 0-1.7 1-3 1" />
        </svg>
      </div>
      <div className="text-center sm:text-left">
        <h3 className="font-heading text-2xl font-extrabold !mb-3">¡Gracias por querer crecer con nosotros!</h3>
        <span className="inline-block rounded-full bg-[#fbe3da] px-3 py-1 text-xs font-bold text-[#7a3b24]">Solicitud en revisión</span>
        <p className="mt-4">Hemos recibido correctamente tu solicitud para formar parte de {program}.</p>
        <p className="mt-3">Nuestro equipo revisará tu información y te notificará por correo electrónico los próximos pasos para comenzar esta aventura juntos.</p>
        <hr className="my-5 border-sand-dark" />
        <div className="flex gap-3 text-left">
          <svg viewBox="0 0 24 24" width="22" height="22" className="mt-0.5 shrink-0 text-teal" {...icon}>
            <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          <div>
            <p className="font-bold">Tu tranquilidad es importante para nosotros.</p>
            <p className="mt-1 text-sm text-muted">No se activará ninguna cuenta, enlace de afiliado ni se realizará ningún cobro durante el proceso de revisión.</p>
          </div>
        </div>
        <p className="mt-5 font-bold text-teal">Compartamos Brasil. Crezcamos juntos.</p>
        <p className="mt-1 text-sm text-muted">Equipo RutaBrasil</p>
      </div>
    </div>
  );
});

export default SignupSuccess;
