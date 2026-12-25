"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "@/components/ui/LocaleLink";
import Navbar from "@/components/sections/Navbar";
import { type BlogPost } from "@/lib/posts";

/* ── Helpers ── */
function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00").toLocaleDateString("es-AR", {
    year: "numeric", month: "long", day: "numeric",
  });
}

const CATEGORY_COLORS: Record<BlogPost["category"], string> = {
  Destinos: "bg-brand text-white",
  Guías:    "bg-teal text-white",
  Playas:   "bg-gold text-brand",
  Tips:     "bg-sand text-ink",
};

const CATEGORY_PILLS: { cat: string; icon: React.ReactNode }[] = [
  { cat: "Todos", icon: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="1.5" y="1.5" width="5" height="5" rx="1.2"/><rect x="9.5" y="1.5" width="5" height="5" rx="1.2"/>
      <rect x="1.5" y="9.5" width="5" height="5" rx="1.2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1.2"/>
    </svg>
  )},
  { cat: "Destinos", icon: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 1.5C5.5 1.5 3.5 3.6 3.5 6.1C3.5 9.6 8 14.5 8 14.5S12.5 9.6 12.5 6.1C12.5 3.6 10.5 1.5 8 1.5Z"/>
      <circle cx="8" cy="6" r="1.6"/>
    </svg>
  )},
  { cat: "Guías", icon: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 3.5C8 3.5 6 2.5 2.5 3V13C6 12.5 8 13.5 8 13.5S10 12.5 13.5 13V3C10 2.5 8 3.5 8 3.5Z"/>
      <line x1="8" y1="3.5" x2="8" y2="13.5"/>
    </svg>
  )},
  { cat: "Playas", icon: (
    <svg width="18" height="16" viewBox="0 0 18 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 7C3 5 5 5 7 7S11 9 13 7S15 5 17 7"/>
      <path d="M1 11C3 9 5 9 7 11S11 13 13 11S15 9 17 11"/>
    </svg>
  )},
  { cat: "Tips", icon: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 11C6 11 5 9 5 7C5 4.8 6.3 3 8 3C9.7 3 11 4.8 11 7C11 9 10 11 10 11H6Z"/>
      <line x1="6.5" y1="12.5" x2="9.5" y2="12.5"/>
      <line x1="7" y1="14" x2="9" y2="14"/>
    </svg>
  )},
];

/* ── Post card ── */
function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <article className="rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col">
        <div className="relative h-52 overflow-hidden shrink-0">
          <Image src={post.heroImage} alt={post.title} fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"/>
          <span className={`absolute top-4 left-4 font-bold text-[11px] uppercase tracking-wider rounded-full px-3 py-1.5 ${CATEGORY_COLORS[post.category]}`}>
            {post.category}
          </span>
        </div>
        <div className="h-[3px] w-10 bg-teal mx-5 mt-4 shrink-0"/>
        <div className="px-5 pt-3 pb-5 flex flex-col flex-1">
          <span className="text-xs text-muted mb-3">{formatDate(post.publishedAt)}</span>
          <h3 className="font-heading font-extrabold text-ink text-lg leading-snug line-clamp-2 mb-2 group-hover:text-teal transition-colors">
            {post.title}
          </h3>
          <p className="text-muted text-sm line-clamp-3 leading-relaxed flex-1">{post.excerpt}</p>
          <div className="flex items-center gap-3 mt-5 pt-4 border-t border-sand/60">
            <div className="w-9 h-9 rounded-full overflow-hidden shrink-0">
              <Image src="/manu-avatar.jpg" alt="Manu" width={36} height={36} className="rounded-full object-cover w-full h-full"/>
            </div>
            <div>
              <p className="font-bold text-ink text-sm leading-tight">Manu</p>
              <p className="text-[11px] text-muted leading-tight">Viajero y escritor apasionado por la cultura Brasileña</p>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

/* ── Main client page ── */
export default function BlogPageClient({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return posts.filter((post) => {
      const matchQ = !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.body.toLowerCase().includes(q);
      const matchCat = activeCategory === "Todos" || post.category === activeCategory;
      return matchQ && matchCat;
    });
  }, [posts, query, activeCategory]);

  const isFiltering = query.trim() !== "" || activeCategory !== "Todos";
  const [featured, ...rest] = posts;

  return (
    <>
      <Navbar />

      {/* ── Hero "Brasil sin filtro" ── */}
      <header
        className="text-white overflow-hidden"
        style={{
          backgroundColor: "#064E3B",
          backgroundImage: "linear-gradient(90deg,#064E3B 0%,#064E3B 42%,rgba(6,78,59,0.5) 75%,rgba(6,78,59,0.12) 100%),url('/images/blog-hero-bg.jpg')",
          backgroundPosition: "right center",
          backgroundSize: "auto 100%",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="max-w-[1200px] mx-auto px-8 pt-[150px] pb-14">
          <p className="text-[11px] font-bold tracking-[0.19em] uppercase mb-3" style={{ color: "#009D91" }}>
            ▱&nbsp;&nbsp; La revista de rutabrasil.co
          </p>
          <h1 className="font-heading font-extrabold leading-tight tracking-tight mb-5" style={{ fontSize: "clamp(44px,6vw,78px)" }}>
            <span className="text-white">Brasil </span>
            <em className="text-gold italic">sin filtro.</em>
          </h1>
          <p className="text-white/70 text-base leading-relaxed mb-8 max-w-[560px]">
            El Brasil que quieres conocer, contado como realmente es. Historias, destinos y consejos para viajar, explorar y vivir Brasil.
          </p>

          {/* Functional search bar */}
          <form
            role="search"
            className="flex items-center gap-3 bg-white rounded-full max-w-[560px]"
            style={{ padding: "7px 8px 7px 20px" }}
            onSubmit={(e) => e.preventDefault()}
          >
            <span aria-hidden="true" className="text-lg shrink-0 text-brand">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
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
        </div>
      </header>

      {/* ── Content ── */}
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-14">

        {/* Category pills */}
        <section aria-label="Categorías">
          <div className="flex flex-wrap gap-3">
            {CATEGORY_PILLS.map(({ cat, icon }) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm border transition-colors ${
                  activeCategory === cat
                    ? "bg-brand text-white border-brand font-bold"
                    : "bg-cream text-ink border-zinc-200 font-medium hover:border-teal hover:text-teal"
                }`}
              >
                {icon}{cat}
              </button>
            ))}
          </div>
        </section>

        {/* Results */}
        {isFiltering ? (
          filtered.length > 0 ? (
            <section aria-label="Resultados de búsqueda">
              {query && (
                <p className="text-sm text-muted mb-6">
                  {filtered.length} resultado{filtered.length !== 1 ? "s" : ""} para{" "}
                  <strong className="text-ink">"{query}"</strong>
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map((post) => <PostCard key={post.slug} post={post} />)}
              </div>
            </section>
          ) : (
            <div className="py-20 text-center">
              <p className="text-2xl mb-2">🔍</p>
              <p className="font-heading font-bold text-ink text-xl mb-2">Sin resultados</p>
              <p className="text-muted text-sm">
                No encontramos artículos para{" "}
                <strong>"{query}"</strong>. Prueba con otro término.
              </p>
              <button
                onClick={() => { setQuery(""); setActiveCategory("Todos"); }}
                className="mt-6 text-teal font-bold text-sm hover:underline"
              >
                Ver todos los artículos
              </button>
            </div>
          )
        ) : (
          <>
            {/* Featured */}
            {featured && (
              <section aria-label="Artículo destacado">
                <p className="eyebrow mb-6">Destacado</p>
                <article className="group rounded-3xl overflow-hidden bg-white shadow-md hover:shadow-lg transition-shadow grid md:grid-cols-2">
                  <div className="relative h-72 md:h-auto min-h-[300px] overflow-hidden">
                    <Image src={featured.heroImage} alt={featured.title} fill
                      sizes="(max-width: 768px) 100vw, 50vw" priority
                      className="object-cover group-hover:scale-105 transition-transform duration-700"/>
                  </div>
                  <div className="p-10 flex flex-col justify-center">
                    <span className={`inline-block font-bold rounded-full px-4 py-1.5 text-sm uppercase tracking-wide ${CATEGORY_COLORS[featured.category]}`}>
                      {featured.category}
                    </span>
                    <h2 className="font-heading font-extrabold text-ink text-[clamp(22px,2.5vw,32px)] leading-tight mt-4 mb-3 group-hover:text-teal transition-colors">
                      {featured.title}
                    </h2>
                    <p className="text-muted leading-relaxed mb-6">{featured.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col gap-0.5 text-sm text-muted">
                        <span>{formatDate(featured.publishedAt)}</span>
                        <span>{featured.readTime} min de lectura</span>
                      </div>
                      <Link href={`/blog/${featured.slug}`}
                        className="inline-flex items-center gap-2 bg-brand text-white font-bold rounded-full px-6 py-3 text-sm hover:bg-teal transition-colors">
                        Leer artículo →
                      </Link>
                    </div>
                  </div>
                </article>
              </section>
            )}

            {/* Rest grid */}
            {rest.length > 0 && (
              <section aria-label="Todos los artículos">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {rest.map((post) => <PostCard key={post.slug} post={post} />)}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </>
  );
}
