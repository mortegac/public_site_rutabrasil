import type { BlogPost } from "./posts";

/** Enlaza entre sí todos los artículos de Río y Paraty: cada uno lista a los demás al final. */
export function withRelated(posts: BlogPost[]): BlogPost[] {
  return posts.map((post) => ({
    ...post,
    body: `${post.body}\n\n## Más sobre Río y Paraty\n\n${posts
      .filter((other) => other.slug !== post.slug)
      .map((other) => `- [${other.title}](/blog/${other.slug})`)
      .join("\n")}`,
  }));
}
