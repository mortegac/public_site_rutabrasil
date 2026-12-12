export default function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="load-error" role="alert">
      <span>{message}</span>
      <button type="button" className="btn" onClick={onRetry}>Reintentar</button>
    </div>
  );
}
