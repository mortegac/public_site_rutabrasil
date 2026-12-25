import Link from "@/components/ui/LocaleLink";
import { fetchDestinationList } from "@/lib/destinationCatalog";
import { BLOG_POSTS } from "@/lib/posts";
import { LEGAL_LINKS } from "@/lib/legal-links";
import { pageMetadata } from "@/components/partners/ui";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export const metadata = pageMetadata(
  "/sitemap",
  "Mapa del sitio de Ruta Brasil",
  "Todas las páginas de Ruta Brasil por categoría: destinos, blog, planificador, programas comerciales e información legal."
);

// Se genera en cada build, por lo que incluye páginas nuevas automáticamente.
const BLOG_CATEGORIES = ["Destinos", "Guías", "Playas", "Tips"] as const;

type Pair = readonly [string, string];
const STATIC_GROUPS: { title: string; links: Pair[] }[] = [
  { title: "Planifica tu viaje", links: [["Inicio", "/"], ["Planificador de viaje", "/plannerv2"], ["Vivir en Brasil", "/vivir-en-brasil"]] },
  {
    title: "Programas comerciales",
    links: [
      ["RutaPartners", "/partners"], ["Afiliados", "/partners/afiliados"], ["RutaBusiness", "/business"],
      ["Alojamientos", "/business/alojamientos"], ["Restaurantes", "/business/restaurantes"],
      ["Operadores turísticos", "/business/operadores-turisticos"], ["Transporte", "/business/transporte"],
    ],
  },
  { title: "Información legal", links: LEGAL_LINKS.map((l): Pair => [l.label, l.href]) },
];

function List({ title, links, level = 2 }: { title: string; links: readonly (readonly [string, string])[]; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <section className="mb-8">
      <H className={`font-heading font-extrabold text-brand ${level === 2 ? "mb-3 text-2xl" : "mb-2 text-lg"}`}>{title}</H>
      <ul className="columns-1 gap-8 sm:columns-2 lg:columns-3">
        {links.map(([label, href]) => (
          <li key={href} className="mb-1.5 break-inside-avoid">
            <Link href={href} className="text-teal underline-offset-2 hover:underline">{label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function SitemapPage() {
  const destinations = (await fetchDestinationList()).map((d) => [d.name, `/destinos/${d.slug}`] as const);

  return (
    <>
      <Navbar />
    <main className="mx-auto w-full max-w-5xl px-5 pb-20 pt-[150px] font-body text-ink">
      <h1 className="mb-8 font-heading font-extrabold text-brand !text-[clamp(32px,4vw,52px)]">Mapa del sitio</h1>
      {STATIC_GROUPS.slice(0, 1).map((g) => <List key={g.title} title={g.title} links={g.links} />)}
      <List title="Destinos" links={[["Todos los destinos por región", "/destinos"] as const, ...destinations]} />
      <section className="mb-8">
        <h2 className="mb-3 font-heading text-2xl font-extrabold text-brand">
          <Link href="/blog" className="hover:underline">Blog</Link>
        </h2>
        {BLOG_CATEGORIES.map((cat) => {
          const posts = BLOG_POSTS.filter((p) => p.category === cat).map((p) => [p.title, `/blog/${p.slug}`] as const);
          return posts.length ? <List key={cat} level={3} title={cat} links={posts} /> : null;
        })}
      </section>
      {STATIC_GROUPS.slice(1).map((g) => <List key={g.title} title={g.title} links={g.links} />)}
    </main>
      <Footer />
    </>
  );
}
