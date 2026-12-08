import CopyButton from './CopyButton'
import { ChevronDown, FlagIcon } from './icons'

/* The answer, hidden until asked for so the writeup can be read as a puzzle. */
export default function Flag({ value }) {
  return (
    <details className="group mt-10 rounded-xl bg-surface shadow-[0_0_0_1px_var(--color-line)]">
      <summary className="press flex h-12 list-none items-center gap-2 rounded-xl px-4 font-medium hover:bg-hover [&::-webkit-details-marker]:hidden">
        <FlagIcon className="size-3.5 text-fg-subtle" />
        Flag
        <span className="ml-auto inline-flex items-center gap-1 text-ui text-fg-muted">
          <span className="group-open:hidden">Show flag</span>
          <span className="hidden group-open:inline">Hide flag</span>
          <ChevronDown className="size-3.5 transition-[rotate] duration-150 ease-[var(--ease-out-soft)] group-open:rotate-180" />
        </span>
      </summary>
      <div className="-mt-1 flex items-center gap-2 pr-2.5 pb-2.5 pl-4">
        <code className="min-w-0 flex-1 font-mono text-ui break-all text-fg">{value}</code>
        <CopyButton value={value} label="Copy the flag" />
      </div>
    </details>
  )
}
