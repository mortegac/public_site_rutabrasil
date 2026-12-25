import type { Metadata } from "next";
import { BLOG_POSTS } from "@/lib/posts";
import BlogPageClient from "@/components/sections/BlogPageClient";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Blog · Brasil sin filtro",
  description:
    "Artículos de viaje sobre Brasil: destinos, guías prácticas, playas y tips para viajeros en español.",
};

export default function BlogIndexPage() {
  return (
    <>
      <BlogPageClient posts={BLOG_POSTS} />
      <Footer />
    </>
  );
}
