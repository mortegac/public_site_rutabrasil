import Image from "next/image";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import type { DestinationInfo } from "@/lib/destinationCatalog";

// Primera frase del resumen cuando el destino aún no tiene frase editorial.
const firstSentence = (t?: string | null) => t?.split(/(?<=[.!?])\s/)[0] ?? "";

export default function DestinationCard({ dest, featured = false }: { dest: DestinationInfo; featured?: boolean }) {
  const text = dest.tagline ?? firstSentence(dest.resumen);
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
        {text && <p className="mb-3 line-clamp-2 text-sm leading-snug text-brand-light">{text}</p>}
        <div className="flex flex-wrap gap-2">
          {dest.price && <Badge variant="price">{dest.price}</Badge>}
          {dest.days && <Badge variant="daysOnDark">{dest.days} días</Badge>}
        </div>
      </div>
    </Link>
  );
}
