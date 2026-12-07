import { useEffect, useRef, useState } from 'react'
import { CheckIcon, CopyIcon } from './icons'

/* An icon button that copies `value`; the icon turns into a check for a moment. */
export default function CopyButton({ value, label }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      return
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1600)
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      className="press relative grid size-7 shrink-0 place-items-center rounded-md text-fg-subtle hover:bg-hover hover:text-fg"
    >
      {/* A larger target than the icon, without moving it. */}
      <span aria-hidden="true" className="absolute -inset-1" />
      <span className="copy-icon" data-shown={!copied}>
        <CopyIcon />
      </span>
      <span className="copy-icon" data-shown={copied}>
        <CheckIcon />
      </span>
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  )
}
