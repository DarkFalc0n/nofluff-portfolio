import { Link } from 'react-router'
import { posts } from '../data/blog'
import { formatPostDate } from '../data/blogPost'

export function BlogList() {
  if (posts.length === 0) {
    return (
      <p className="prose dark:prose-invert">
        Working on it, check back later!
      </p>
    )
  }

  return (
    <ol className="space-y-8">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link to={`/blogs/${post.slug}`} className="group block">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 className="text-[20px] leading-[21px] tracking-normal text-muted-foreground transition-colors group-hover:text-foreground">
                {post.title}
              </h2>
              <p className="text-[12px] leading-[17px] text-muted-foreground">
                {formatPostDate(post.date)}
              </p>
            </div>
            <p className="mt-1 text-[12px] leading-[17px]">{post.summary}</p>
          </Link>
        </li>
      ))}
    </ol>
  )
}
