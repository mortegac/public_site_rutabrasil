import RootDocument from "@/components/RootDocument";
import SeoLinks from "@/components/SeoLinks";
import { LOCALE_SEGMENTS, localeBySlug } from "@/lib/locales";

export { metadata } from "@/components/RootDocument";

export function generateStaticParams() {
  return LOCALE_SEGMENTS.map((locale) => ({ locale }));
}

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const country = localeBySlug((await params).locale)?.country;
  return (
    <RootDocument lang={country ? `es-${country}` : "es"}>
      <SeoLinks />
      {children}
    </RootDocument>
  );
}
