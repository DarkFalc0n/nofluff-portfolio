import { useEffect, useMemo, useRef } from 'react'
import { Navigate, useParams } from 'react-router'
import { getPostBySlug } from '../data/blog'
import { formatPostDate } from '../data/blogPost'
import { loadHighlighter } from '../lib/highlight'
import { renderMarkdown } from '../lib/markdown'

export function BlogPost() {
  const { slug } = useParams()
  const post = slug ? getPostBySlug(slug) : undefined
  const html = useMemo(
    () => (post ? renderMarkdown(post.content) : ''),
    [post],
  )
  const proseRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prose = proseRef.current
    if (!prose) return

    const blocks = prose.querySelectorAll<HTMLElement>('pre code')
    if (blocks.length === 0) return

    let active = true

    loadHighlighter()
      .then((highlight) => {
        if (!active) return
        for (const block of blocks) {
          const language = Array.from(block.classList)
            .find((name) => name.startsWith('language-'))
            ?.slice('language-'.length)
          block.innerHTML = highlight(block.textContent ?? '', language ?? '')
          block.classList.add('hljs')
        }
      })
      .catch((error: unknown) => {
        if (active) console.error('Failed to highlight code', error)
      })

    return () => {
      active = false
    }
  }, [html])

  if (!post) {
    return <Navigate to="/blogs" replace />
  }

  return (
    <article>
      <h1 className="text-heading">{post.title}</h1>

      <p className="mt-1 text-[12px] leading-[17px] text-muted-foreground">
        {formatPostDate(post.date)}
      </p>

      <p className="mt-4 max-w-[46ch] text-body text-muted-foreground">
        {post.summary}
      </p>

      <div
        ref={proseRef}
        className="prose dark:prose-invert mt-8 max-w-none"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </article>
  )
}
