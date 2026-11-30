/// <reference types="node" />

import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseBlogPost } from './blogPost'
import { portfolio } from './portfolio'

const blogsDir = fileURLToPath(new URL('../content/blogs', import.meta.url))
const blogFiles = readdirSync(blogsDir).filter((file) => file.endsWith('.md'))

for (const file of blogFiles) {
  parseBlogPost(file.slice(0, -'.md'.length), readFileSync(join(blogsDir, file), 'utf8'))
}

console.log(
  `portfolio.json is valid: ${portfolio.name}, ${portfolio.experience.length} experience entries, ${portfolio.projects.length} projects. ${blogFiles.length} blog post(s) valid.`,
)
