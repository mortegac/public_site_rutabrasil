"use client";

export default function BlogSearchForm() {
  return (
    <form
      role="search"
      className="flex items-center gap-3 bg-white rounded-full max-w-[560px]"
      style={{ padding: "7px 8px 7px 20px", color: "#064E3B" }}
      onSubmit={(e) => e.preventDefault()}
    >
      <span aria-hidden="true" className="text-lg shrink-0">⌕</span>
      <input
        type="search"
        aria-label="Buscar artículos"
        placeholder="¿Qué quieres descubrir de Brasil?"
        className="flex-1 bg-transparent border-0 text-sm text-brand placeholder:text-brand/50 focus:outline-none"
      />
      <button
        type="submit"
        className="bg-gold text-brand font-bold text-sm rounded-full px-6 py-3 shrink-0 hover:opacity-90 transition-opacity"
      >
        Buscar
      </button>
    </form>
  );
}
