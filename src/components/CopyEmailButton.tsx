import { Check, Clipboard } from 'lucide-react'
import { useState } from 'react'

async function copyText(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value)
    return
  }

  // Fallback for insecure contexts where the async clipboard API is absent.
  const textarea = document.createElement('textarea')
  textarea.value = value
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.append(textarea)
  textarea.select()
  const copied = document.execCommand('copy')
  textarea.remove()
  if (!copied) throw new Error('Copy failed')
}

export function CopyEmailButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)

  async function handleClick() {
    try {
      await copyText(value)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={() => void handleClick()}
      onMouseLeave={() => setCopied(false)}
      onBlur={() => setCopied(false)}
      aria-label={`Copy email ${value}`}
      title="Copy email"
      className="group inline-flex cursor-pointer items-center gap-1 self-start text-body leading-meta text-foreground"
    >
      <span className="group-hover:underline">{value}</span>

      <span className="invisible inline-flex size-6 items-center justify-center text-muted-foreground group-hover:visible group-focus-visible:visible">
        {copied ? (
          <Check size={14} strokeWidth={1.75} />
        ) : (
          <Clipboard size={14} strokeWidth={1.75} />
        )}
      </span>

      <span aria-live="polite" className="sr-only">
        {copied ? 'Email copied to clipboard' : ''}
      </span>
    </button>
  )
}
