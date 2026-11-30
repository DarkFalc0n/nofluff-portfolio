import { Marked } from 'marked'

const marked = new Marked()

/** Synchronous Markdown; code highlighting is applied after paint by BlogPost. */
export function renderMarkdown(source: string): string {
  return marked.parse(source, { async: false }) as string
}
