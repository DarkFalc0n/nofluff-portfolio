type HighlightCode = (code: string, lang: string) => string

let highlighterPromise: Promise<HighlightCode> | null = null

/**
 * Loads the highlight.js runtime as one lazy chunk. Nothing downloads until a
 * Markdown block actually contains code.
 */
export function loadHighlighter(): Promise<HighlightCode> {
  highlighterPromise ??= import('./highlightRuntime').then(
    (module) => module.highlight,
  )
  return highlighterPromise
}
