import { parseBlogPost, type BlogPost } from './blogPost'

const files = import.meta.glob('../content/blogs/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function slugFromPath(path: string): string {
  return path.split('/').pop()!.replace(/\.md$/, '')
}

/** Newest first: ISO dates sort lexicographically. */
export const posts: BlogPost[] = Object.entries(files)
  .map(([path, raw]) => parseBlogPost(slugFromPath(path), raw))
  .sort((a, b) => b.date.localeCompare(a.date))

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug)
}
