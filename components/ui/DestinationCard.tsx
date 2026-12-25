import Image from "next/image";
import Link from "@/components/ui/LocaleLink";
import type { DestinationInfo } from "@/lib/destinationCatalog";

// Primera frase del resumen cuando el destino aún no tiene frase editorial.
const firstSentence = (t?: string | null) => t?.split(/(?<=[.!?])\s/)[0] ?? "";

export default function DestinationCard({ dest, featured = false }: { dest: DestinationInfo; featured?: boolean }) {
  const text = dest.tagline ?? firstSentence(dest.resumen);
  if (!featured) {
    // Diseño de las cards del paso 2 del planner: foto arriba, nombre y frase debajo.
    return (
      <Link
        href={`/destinos/${dest.slug}`}
        aria-label={`Ver ${dest.name}`}
        className="group flex flex-col overflow-hidden rounded-2xl border-2 border-brand/15 bg-white no-underline transition-colors hover:border-teal/60"
      >
        <span className="relative block aspect-[4/3] bg-linear-to-br from-teal to-brand">
          {dest.image && (
            <Image
              src={dest.image}
              alt={`${dest.name}, ${dest.state}${dest.tagline ? ` — ${dest.tagline}` : ""}`}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          )}
        </span>
        <span className="block p-4">
          <span className="block break-words font-bold text-ink">{dest.name}</span>
          <span className="mb-1 block text-[11px] font-bold uppercase tracking-[1.5px] text-teal">{dest.macro} · {dest.state}</span>
          {text && <span className="line-clamp-2 text-sm text-muted">{text}</span>}
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={`/destinos/${dest.slug}`}
      aria-label={`Ver ${dest.name}`}
      className={`group relative block ${featured ? "aspect-[4/5]" : "aspect-[3/4]"} overflow-hidden rounded-[12px] bg-brand no-underline shadow-[0_4px_16px_rgba(0,0,0,.12)] transition-transform hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(0,0,0,.2)]`}
    >
      {dest.image && (
        <Image
          src={dest.image}
          alt={`${dest.name}, ${dest.state}${dest.tagline ? ` — ${dest.tagline}` : ""}`}
          fill
          className="object-cover"
          sizes={featured ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
        />
      )}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(6,78,59,.88) 0%, rgba(6,78,59,.12) 55%, transparent 100%)" }}
        aria-hidden="true"
      />
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <p className="mb-1 text-[10px] font-bold uppercase tracking-[2px] text-gold">
          {dest.macro} · {dest.state}
        </p>
        <h3 className="mb-2 font-heading text-2xl font-extrabold leading-tight text-white">{dest.name}</h3>
        {text && <p className="line-clamp-2 text-sm leading-snug text-brand-light">{text}</p>}
      </div>
    </Link>
  );
}
