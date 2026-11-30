import about from '../content/about.md?raw'
import { renderMarkdown } from '../lib/markdown'

const aboutHtml = renderMarkdown(about)

export function AboutSection() {
  return (
    <section aria-label="About" className="w-full">
      <div
        className="prose dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: aboutHtml }}
      />
    </section>
  )
}
