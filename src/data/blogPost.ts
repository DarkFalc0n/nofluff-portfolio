import { z } from 'zod'

const text = z.string().trim().min(1)

const frontmatterSchema = z.strictObject({
  title: text,
  date: z.iso.date(),
  summary: text,
})

type Frontmatter = z.infer<typeof frontmatterSchema>

export type BlogPost = Frontmatter & {
  slug: string
  content: string
}

/** Parses the leading `key: value` block; Markdown itself is left to marked. */
function parseFrontmatter(raw: string): {
  data: Record<string, string>
  content: string
} {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(
    raw.replace(/^\uFEFF/, ''),
  )
  if (!match) {
    throw new Error('Expected frontmatter delimited by --- lines.')
  }

  const data: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim()) continue
    const separator = line.indexOf(':')
    if (separator === -1) {
      throw new Error(`Invalid frontmatter line: ${line}`)
    }
    const key = line.slice(0, separator).trim()
    const value = line.slice(separator + 1).trim()
    if (!key || !value) {
      throw new Error(`Invalid frontmatter entry: ${line}`)
    }
    data[key] = value
  }

  return { data, content: match[2].trim() }
}

export function parseBlogPost(slug: string, raw: string): BlogPost {
  try {
    const { data, content } = parseFrontmatter(raw)
    if (!content) {
      throw new Error('The post has no content.')
    }
    return { slug, ...frontmatterSchema.parse(data), content }
  } catch (error) {
    const detail =
      error instanceof z.ZodError
        ? z.prettifyError(error)
        : error instanceof Error
          ? error.message
          : String(error)
    throw new Error(
      `Invalid blog post src/content/blogs/${slug}.md:\n${detail}`,
      { cause: error },
    )
  }
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

export function formatPostDate(date: string): string {
  return dateFormatter.format(new Date(`${date}T00:00:00`))
}
