import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BLOG_POSTS, getPostBySlug, getRelatedPosts, type BlogPost } from "@/lib/posts";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import PlannerLink from "@/components/planner/PlannerLink";
import { infoHref, isHandoffOn } from "@/lib/plannerLinks";

// Página estática por slug; lee params (dato de URL) fuera de Suspense.
// Permitimos ruta bloqueante para evitar el aviso de navegación instantánea (PPR).
export const instant = false;

/* ══════════════════════════════════════════════
   STATIC PARAMS
══════════════════════════════════════════════ */
export function generateStaticParams(): Array<{ slug: string }> {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

/* ══════════════════════════════════════════════
   METADATA
══════════════════════════════════════════════ */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Artículo no encontrado" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [
        {
          url: post.heroImage,
          width: 1400,
          height: 700,
          alt: post.title,
        },
      ],
      type: "article",
      publishedTime: post.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.heroImage],
    },
  };
}

/* ══════════════════════════════════════════════
   SIMPLE MARKDOWN RENDERER
   Handles: ## h2, ### h3, **bold**, paragraphs, - lists, ![alt](url) images
══════════════════════════════════════════════ */

const IMG_RE = /^!\[([^\]]*)\]\(([^)]+)\)$/;

function renderMarkdown(markdown: string): React.ReactNode[] {
  const lines = markdown.split("\n");
  const nodes: React.ReactNode[] = [];
  let key = 0;

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // Skip empty lines
    if (line.trim() === "") {
      i++;
      continue;
    }

    // Inline image: ![alt](url)
    const imgMatch = line.match(IMG_RE);
    if (imgMatch) {
      const [, alt, src] = imgMatch;
      nodes.push(
        <figure key={key++} className="my-8 rounded-2xl overflow-hidden">
          <div className="relative w-full aspect-[16/9]">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 768px) 100vw, 760px"
              className="object-cover"
            />
          </div>
          {alt && (
            <figcaption className="text-xs text-muted text-center mt-2 italic">
              {alt}
            </figcaption>
          )}
        </figure>
      );
      i++;
      continue;
    }

    // h1 (title already rendered as hero — skip)
    if (line.startsWith("# ") && !line.startsWith("## ")) {
      i++;
      continue;
    }

    // h2
    if (line.startsWith("## ")) {
      nodes.push(
        <h2
          key={key++}
          className="font-heading font-extrabold text-ink text-[28px] leading-tight tracking-tight mt-10 mb-4 first:mt-0"
        >
          {line.slice(3)}
        </h2>
      );
      i++;
      continue;
    }

    // h3
    if (line.startsWith("### ")) {
      nodes.push(
        <h3
          key={key++}
          className="font-heading font-bold text-ink text-[21px] leading-snug mt-8 mb-3"
        >
          {line.slice(4)}
        </h3>
      );
      i++;
      continue;
    }

    // Horizontal rule ---
    if (/^---+$/.test(line.trim())) {
      nodes.push(<hr key={key++} className="border-sand my-10" />);
      i++;
      continue;
    }

    // Markdown table (starts with |)
    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }
      const dataRows = tableLines.filter(
        (l) => !/^[\s|:-]+$/.test(l)
      );
      const [headerRow, ...bodyRows] = dataRows;
      const headers = headerRow
        ? headerRow.split("|").map((h) => h.trim()).filter(Boolean)
        : [];
      nodes.push(
        <div key={key++} className="overflow-x-auto my-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-brand text-white">
                {headers.map((h, idx) => (
                  <th key={idx} className="px-4 py-2 text-left font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bodyRows.map((row, rIdx) => {
                const cells = row.split("|").map((c) => c.trim()).filter(Boolean);
                return (
                  <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-sand/40"}>
                    {cells.map((cell, cIdx) => (
                      <td key={cIdx} className="px-4 py-2 text-ink">{cell}</td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Unordered list items
    if (line.startsWith("- ") || line.startsWith("* ")) {
      const items: string[] = [];
      while (i < lines.length && (lines[i].startsWith("- ") || lines[i].startsWith("* "))) {
        items.push(lines[i].slice(2));
        i++;
      }
      nodes.push(
        <ul key={key++} className="list-disc list-inside space-y-1 my-4 text-ink">
          {items.map((item, idx) => (
            <li key={idx} className="text-lg leading-relaxed">{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Regular paragraph
    nodes.push(
      <p key={key++} className="text-ink leading-relaxed text-lg my-4">
        {renderInline(line)}
      </p>
    );
    i++;
  }

  return nodes;
}

/** Render inline markdown: **bold**, [label](url) links */
const LINK_RE = /^\[([^\]]+)\]\(([^)]+)\)$/;

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  if (parts.length === 1) return text;

  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="text-brand font-bold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const link = part.match(LINK_RE);
    if (link) {
      const [, label, href] = link;
      const external = href.startsWith("http");
      return (
        <a
          key={idx}
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="text-teal font-semibold underline underline-offset-2 hover:text-brand transition-colors"
        >
          {label}
        </a>
      );
    }
    return part;
  });
}

/* ══════════════════════════════════════════════
   HELPERS
══════════════════════════════════════════════ */
const CATEGORY_COLORS: Record<BlogPost["category"], string> = {
  Destinos: "bg-brand text-white",
  Guías: "bg-teal text-white",
  Playas: "bg-gold text-brand",
  Tips: "bg-sand text-ink",
};

function formatDate(iso: string): string {
  const date = new Date(iso + "T00:00:00");
  return date.toLocaleDateString("es-AR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function RelatedCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <article className="rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col">
        {/* Image with category pill overlay */}
        <div className="relative h-52 overflow-hidden shrink-0">
          <Image
            src={post.heroImage}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <span
            className={`absolute top-4 left-4 font-bold text-[11px] uppercase tracking-wider rounded-full px-3 py-1.5 ${CATEGORY_COLORS[post.category]}`}
          >
            {post.category}
          </span>
        </div>

        {/* Teal accent bar */}
        <div className="h-[3px] w-10 bg-teal mx-5 mt-4 shrink-0" />

        {/* Content */}
        <div className="px-5 pt-3 pb-5 flex flex-col flex-1">
          <span className="text-xs text-muted mb-3">{formatDate(post.publishedAt)}</span>
          <h3 className="font-heading font-extrabold text-ink text-lg leading-snug line-clamp-2 mb-2 group-hover:text-teal transition-colors">
            {post.title}
          </h3>
          <p className="text-muted text-sm line-clamp-3 leading-relaxed flex-1">
            {post.excerpt}
          </p>
          {/* Author */}
          <div className="flex items-center gap-3 mt-5 pt-4 border-t border-sand/60">
            <div className="w-9 h-9 rounded-full overflow-hidden shrink-0">
              <Image
                src="/manu-avatar.jpg"
                alt="Manu"
                width={36}
                height={36}
                className="rounded-full object-cover w-full h-full"
              />
            </div>
            <div>
              <p className="font-bold text-ink text-sm leading-tight">Manu</p>
              <p className="text-[11px] text-muted leading-tight">
                Viajero y escritor apasionado por la cultura Brasileña
              </p>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

/* ══════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════ */
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = getRelatedPosts(post.slug, 3);

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />

      {/* ── Hero section — split layout matching home hero ── */}
      <header className="relative bg-brand text-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto flex min-h-[520px]">
          {/* Left text panel */}
          <div className="w-full md:w-1/2 flex flex-col justify-center pl-[8%] pr-10 pt-[150px] pb-16">
            {/* Category + read time */}
            <div className="flex items-center gap-3 mb-5">
              <span
                className={`inline-block font-bold rounded-full px-4 py-1.5 text-sm uppercase tracking-wide ${CATEGORY_COLORS[post.category]}`}
              >
                {post.category}
              </span>
              <span className="text-white/50 text-sm">{post.readTime} min de lectura</span>
            </div>
            {/* Title — first line white, rest gold like home */}
            <h1 className="font-heading font-extrabold text-[clamp(26px,3.2vw,46px)] leading-tight tracking-tight mb-5 max-w-[520px]">
              <span className="text-white">{post.title.split(":")[0]}</span>
              {post.title.includes(":") && (
                <span className="text-gold">:{post.title.split(":").slice(1).join(":")}</span>
              )}
            </h1>
            <p className="text-white/70 text-[16px] leading-relaxed mb-6 max-w-[480px]">
              {post.excerpt}
            </p>
            <span className="text-white/40 text-sm">{formatDate(post.publishedAt)}</span>
          </div>
        </div>

        {/* Right image — absolute, fills right half of viewport (identical pattern to Hero) */}
        <figure
          className="hidden md:block absolute inset-y-0 right-0 m-0"
          style={{ left: "50%" }}
        >
          <Image
            src={post.heroImage}
            alt={post.title}
            fill
            priority
            sizes="50vw"
            className="object-cover"
          />
        </figure>
      </header>

      {/* ── Article body ── */}
      <article className="max-w-3xl mx-auto px-6 py-16">
        {/* Breadcrumb / meta */}
        <div className="flex items-center gap-2 text-sm mb-10">
          <Link href="/blog" className="text-teal font-bold hover:underline">
            Blog
          </Link>
          <span className="text-muted">/</span>
          <span
            className={`inline-block font-bold rounded-full px-3 py-0.5 text-xs uppercase tracking-wide ${CATEGORY_COLORS[post.category]}`}
          >
            {post.category}
          </span>
          <span className="text-muted ml-auto">{formatDate(post.publishedAt)}</span>
        </div>

        {/* Excerpt lead */}
        <p className="text-xl text-muted font-semibold leading-relaxed mb-10 pb-10 border-b border-sand">
          {post.excerpt}
        </p>

        {/* Markdown body */}
        <div className="prose-custom">{renderMarkdown(post.body)}</div>

        {/* Gallery */}
        {post.galleryImages.length > 0 && (
          <section className="mt-16" aria-label="Galería de imágenes">
            <h2 className="font-heading font-extrabold text-ink text-[28px] mb-8">
              Galería de imágenes
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {post.galleryImages.map((src, idx) => (
                <div
                  key={idx}
                  className={`relative overflow-hidden rounded-xl ${
                    idx === 0 ? "aspect-[4/3] col-span-2 md:col-span-1 md:row-span-2" : "aspect-square"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`${post.title} — imagen ${idx + 1}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── CTA genérico a la landing de RutaPlanner (solo con el handoff activo) ── */}
        {isHandoffOn() && (
          <aside className="mt-16 rounded-2xl bg-brand px-6 py-8 text-center" aria-labelledby="blog-planner-cta">
            <h2 id="blog-planner-cta" className="font-heading font-extrabold text-white text-[clamp(20px,3vw,26px)] mb-2">
              Organiza tu viaje a Brasil con RutaPlanner
            </h2>
            <p className="text-brand-light text-sm mb-5 max-w-md mx-auto">
              Conoce cómo armar tu itinerario día a día, con presupuesto estimado.
            </p>
            <PlannerLink
              href={infoHref()}
              placement="blog"
              intent="discover"
              className="inline-block bg-gold text-brand font-bold px-7 py-3 rounded-full hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Descubre RutaPlanner →
            </PlannerLink>
          </aside>
        )}

        {/* ── Author block ── */}
        <div className="mt-16 pt-8 border-t border-sand flex items-center gap-4">
          <div className="w-14 h-14 rounded-full overflow-hidden shrink-0">
            <Image
              src="/manu-avatar.jpg"
              alt="Manu"
              width={56}
              height={56}
              className="rounded-full object-cover w-full h-full"
            />
          </div>
          <div>
            <p className="font-bold text-ink text-base leading-tight">Manu</p>
            <p className="text-muted text-sm leading-snug mt-0.5">
              Viajero y escritor apasionado por la cultura Brasileña
            </p>
          </div>
        </div>
      </article>

      {/* ── Related posts ── */}
      {related.length > 0 && (
        <section className="bg-sand/40 py-16" aria-label="Artículos relacionados">
          <div className="max-w-6xl mx-auto px-6">
            <p className="eyebrow mb-3">Sigue leyendo</p>
            <h2 className="font-heading font-extrabold text-ink text-[clamp(24px,3vw,36px)] mb-10">
              Más sobre Brasil
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((relPost) => (
                <RelatedCard key={relPost.slug} post={relPost} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
