import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { BLOG_POSTS, type BlogPost } from "@/lib/posts";
import Heading from "@/components/ui/Heading";

export const metadata: Metadata = {
  title: "Blog · Desde el campo",
  description:
    "Artículos de viaje sobre Brasil: destinos, guías prácticas, playas y tips para viajeros en español.",
};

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

function CategoryPill({
  category,
  size = "sm",
}: {
  category: BlogPost["category"];
  size?: "sm" | "md";
}) {
  const colors = CATEGORY_COLORS[category];
  const padding = size === "md" ? "px-4 py-1.5 text-sm" : "px-3 py-1 text-xs";
  return (
    <span
      className={`inline-block font-bold rounded-full uppercase tracking-wide ${colors} ${padding}`}
    >
      {category}
    </span>
  );
}

function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={post.heroImage}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <CategoryPill category={post.category} />
        <h3 className="font-heading font-extrabold text-ink text-xl mt-3 mb-2 line-clamp-2 group-hover:text-teal transition-colors leading-snug">
          {post.title}
        </h3>
        <p className="text-muted text-sm line-clamp-2 mb-4 leading-relaxed">
          {post.excerpt}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted">{post.readTime} min de lectura</span>
          <Link
            href={`/blog/${post.slug}`}
            className="text-teal font-bold text-sm hover:underline transition-colors"
            aria-label={`Leer artículo: ${post.title}`}
          >
            Leer →
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function BlogIndexPage() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <main className="min-h-screen bg-cream">
      {/* ── Hero header ── */}
      <header className="bg-brand text-white pt-[150px] pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="eyebrow hero mb-4">Blog · RutaBrasil</p>
          <Heading as="h1" onDark className="max-w-2xl">
            Desde el campo
          </Heading>
          <p className="text-white/70 font-body text-lg mt-4 max-w-xl leading-relaxed">
            Historias, guías y descubrimientos de quienes viajan, viven y
            respiran Brasil.
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">
        {/* ── Featured post ── */}
        {featured && (
          <section aria-label="Artículo destacado">
            <p className="eyebrow mb-6">Destacado</p>
            <article className="group rounded-3xl overflow-hidden bg-white shadow-md hover:shadow-lg transition-shadow grid md:grid-cols-2">
              <div className="relative h-72 md:h-auto min-h-[300px] overflow-hidden">
                <Image
                  src={featured.heroImage}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-10 flex flex-col justify-center">
                <CategoryPill category={featured.category} size="md" />
                <h2 className="font-heading font-extrabold text-ink text-[clamp(22px,2.5vw,32px)] leading-tight mt-4 mb-3 group-hover:text-teal transition-colors">
                  {featured.title}
                </h2>
                <p className="text-muted leading-relaxed mb-6">
                  {featured.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted">
                    <span>{formatDate(featured.publishedAt)}</span>
                    <span className="mx-2">·</span>
                    <span>{featured.readTime} min de lectura</span>
                  </div>
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="inline-flex items-center gap-2 bg-brand text-white font-bold rounded-full px-6 py-3 text-sm hover:bg-teal transition-colors"
                  >
                    Leer artículo →
                  </Link>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* ── Category filter pills (static) ── */}
        <section aria-label="Categorías">
          <div className="flex flex-wrap gap-3">
            {(["Todos", "Destinos", "Guías", "Playas", "Tips"] as const).map(
              (cat) => (
                <span
                  key={cat}
                  className={`inline-block font-bold rounded-full px-5 py-2 text-sm border transition-colors cursor-default ${
                    cat === "Todos"
                      ? "bg-brand text-white border-brand"
                      : "bg-white text-ink border-sand hover:border-teal hover:text-teal"
                  }`}
                >
                  {cat}
                </span>
              )
            )}
          </div>
        </section>

        {/* ── Post grid ── */}
        {rest.length > 0 && (
          <section aria-label="Todos los artículos">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {rest.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
