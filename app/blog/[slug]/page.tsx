import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BLOG_POSTS, getPostBySlug, getRelatedPosts, type BlogPost } from "@/lib/posts";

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
   Handles: ## h2, ### h3, **bold**, paragraphs, - lists
══════════════════════════════════════════════ */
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

    // Markdown table (starts with |)
    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }
      // Filter out separator rows (----)
      const dataRows = tableLines.filter(
        (l) => !l.replace(/[\s|:-]/g, "").length === false && !/^[\s|:-]+$/.test(l)
      );
      const [headerRow, ...bodyRows] = dataRows;
      const headers = headerRow
        ? headerRow
            .split("|")
            .map((h) => h.trim())
            .filter(Boolean)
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
                const cells = row
                  .split("|")
                  .map((c) => c.trim())
                  .filter(Boolean);
                return (
                  <tr
                    key={rIdx}
                    className={rIdx % 2 === 0 ? "bg-white" : "bg-sand/40"}
                  >
                    {cells.map((cell, cIdx) => (
                      <td key={cIdx} className="px-4 py-2 text-ink">
                        {cell}
                      </td>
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
      while (
        i < lines.length &&
        (lines[i].startsWith("- ") || lines[i].startsWith("* "))
      ) {
        items.push(lines[i].slice(2));
        i++;
      }
      nodes.push(
        <ul key={key++} className="list-disc list-inside space-y-1 my-4 text-ink">
          {items.map((item, idx) => (
            <li key={idx} className="text-lg leading-relaxed">
              {renderInline(item)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Bold lines starting with **X**: (like **Texto**: value) — render as paragraph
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

/** Render inline markdown: **bold**, *italic* */
function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  if (parts.length === 1) return text;

  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="text-brand font-bold">
          {part.slice(2, -2)}
        </strong>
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
    <article className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={post.heroImage}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <span
          className={`inline-block font-bold rounded-full px-3 py-1 text-xs uppercase tracking-wide ${CATEGORY_COLORS[post.category]}`}
        >
          {post.category}
        </span>
        <h3 className="font-heading font-extrabold text-ink text-lg mt-3 mb-2 line-clamp-2 group-hover:text-teal transition-colors leading-snug">
          {post.title}
        </h3>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs text-muted">{post.readTime} min</span>
          <Link
            href={`/blog/${post.slug}`}
            className="text-teal font-bold text-sm hover:underline"
            aria-label={`Leer: ${post.title}`}
          >
            Leer →
          </Link>
        </div>
      </div>
    </article>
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
      {/* ── Hero section ── */}
      <header className="relative w-full h-[480px] overflow-hidden">
        <Image
          src={post.heroImage}
          alt={post.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Category + read time — top right */}
        <div className="absolute top-6 right-6 flex items-center gap-3 mt-[80px]">
          <span
            className={`inline-block font-bold rounded-full px-4 py-1.5 text-sm uppercase tracking-wide ${CATEGORY_COLORS[post.category]}`}
          >
            {post.category}
          </span>
          <span className="bg-black/50 text-white text-xs font-bold rounded-full px-3 py-1.5">
            {post.readTime} min
          </span>
        </div>

        {/* Title — bottom left */}
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-10 pt-20 bg-gradient-to-t from-black/60 to-transparent">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-heading font-extrabold text-white text-[clamp(28px,4vw,48px)] leading-tight tracking-tight">
              {post.title}
            </h1>
          </div>
        </div>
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
      </article>

      {/* ── Related posts ── */}
      {related.length > 0 && (
        <section className="bg-sand/40 py-16" aria-label="Artículos relacionados">
          <div className="max-w-6xl mx-auto px-6">
            <p className="eyebrow mb-3">Seguí leyendo</p>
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
    </main>
  );
}
