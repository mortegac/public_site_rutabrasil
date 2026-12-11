import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import Badge from "@/components/ui/Badge";
import { FEATURED_DESTINATIONS } from "@/lib/destinations";

export default function FeaturedDestinations() {
  const [featured, ...rest] = FEATURED_DESTINATIONS;

  return (
    <section
      id="destinos"
      className="max-w-[1440px] mx-auto px-[5%] py-20"
      aria-labelledby="featured-title"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
        <div>
          <Eyebrow>Dónde Ir</Eyebrow>
          <Heading as="h2" id="featured-title">
            Los destinos que <em className="text-teal not-italic">enamoran</em>
          </Heading>
          <p className="text-muted max-w-[520px] mt-2">
            Descubre seis destinos destacados: regiones, días ideales y niveles
            de presupuesto orientativos.
          </p>
        </div>
        <Link
          href="https://www.google.com/maps/search/?api=1&query=Brasil"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-sm font-bold text-brand border-b-2 border-gold pb-0.5 hover:border-teal transition-colors"
        >
          Explorar mapa de Brasil →
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Featured card — large */}
        <DestCard dest={featured} large />

        {/* Rest */}
        {rest.map((d) => (
          <DestCard key={d.slug} dest={d} />
        ))}
      </div>
    </section>
  );
}

type DestCardProps = {
  dest: (typeof FEATURED_DESTINATIONS)[number];
  large?: boolean;
};

function DestCard({ dest, large }: DestCardProps) {
  return (
    <Link
      href={`/destinos/${dest.slug}`}
      aria-label={`Ver ${dest.name}`}
      className={[
        "group relative rounded-[12px] overflow-hidden block no-underline",
        "shadow-[0_4px_16px_rgba(0,0,0,.12)] transition-transform hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(0,0,0,.2)]",
        large ? "sm:col-span-2 lg:col-span-1 aspect-[3/4]" : "aspect-[3/4]",
      ].join(" ")}
    >
      {/* Image */}
      <Image
        src={dest.image}
        alt={`${dest.name}, ${dest.state} — ${dest.tagline}`}
        fill
        className="object-cover"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(6,78,59,.88) 0%, rgba(6,78,59,.12) 55%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <p className="text-gold text-[10px] font-bold tracking-[2px] uppercase mb-1">
          {dest.macro} · {dest.state}
        </p>
        <h3 className="font-heading font-extrabold text-white text-xl leading-tight mb-2">
          {dest.name}
        </h3>
        <p className="text-brand-light text-sm leading-snug mb-3 line-clamp-2">
          {dest.tagline}
        </p>
        <div className="flex gap-2 flex-wrap">
          <Badge variant="price">{dest.price}</Badge>
          <Badge variant="daysOnDark">{dest.days} días</Badge>
        </div>
      </div>
    </Link>
  );
}
