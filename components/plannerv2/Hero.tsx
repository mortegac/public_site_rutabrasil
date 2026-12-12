export default function Hero({ compact }: { compact: boolean }) {
  return (
    <div className={`mb-4 rounded-2xl bg-brand text-white ${compact ? "p-4" : "p-6 sm:p-9"}`}>
      <h1 className={`mb-1! font-extrabold text-white ${compact ? "text-2xl!" : "text-4xl! sm:text-6xl!"}`}>Brasil, a tu ritmo.</h1>
      <p className="text-brand-light">Crea tu itinerario gratis. Sin tarjeta de crédito</p>
    </div>
  );
}
