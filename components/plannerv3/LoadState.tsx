export default function LoadState({ error, what, retry }: { error: boolean; what: string; retry: () => void }) {
  if (!error) return <p className="hint" role="status">Cargando {what}…</p>;
  return (
    <div className="load-error" role="alert">
      <p>No pudimos cargar {what}. Revisa tu conexión y reintenta.</p>
      <button type="button" className="btn ghost" onClick={retry}>Reintentar</button>
    </div>
  );
}
