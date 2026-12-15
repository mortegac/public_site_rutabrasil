// Aviso de privacidad de los formularios que piden datos personales.
export default function PrivacyNotice({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-start gap-3 rounded-xl border border-sand-dark bg-sand/40 px-4 py-3 text-left text-sm leading-relaxed text-ink ${className}`}>
      {/* Candado de línea (estilo SVG Repo, 2px, sin relleno) */}
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-teal">
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </svg>
      <p className="m-0">
        <strong>Privacidad:</strong> utilizamos los datos de este formulario para responder a tu consulta a través de nuestro servicio de correo.
      </p>
    </div>
  );
}
