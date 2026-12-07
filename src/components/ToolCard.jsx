import CopyButton from './CopyButton'
import { ArrowUpRight, GitIntMark } from './icons'

export default function ToolCard({ tool }) {
  const { name, tags, description, install, repo, screenshot } = tool

  return (
    <article className="rounded-2xl bg-surface p-1.5 shadow-[0_0_0_1px_var(--color-line)]">
      {/* Zoomed on the top-left cards, where the graph is legible at this size. */}
      <picture className="image-outline block aspect-[16/8] overflow-hidden rounded-[10px] bg-canvas">
        <source srcSet={screenshot.light} media="(prefers-color-scheme: light)" />
        <img
          src={screenshot.dark}
          alt={screenshot.alt}
          width="2200"
          height="1375"
          className="h-full w-full origin-top-left scale-[1.6] object-cover object-left-top"
        />
      </picture>

      <div className="px-3 pt-4 pb-2.5 sm:px-3.5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <GitIntMark />
          <h3 className="text-base font-semibold tracking-[-0.01em]">{name}</h3>
          <ul className="flex gap-1.5" aria-label="Built with">
            {tags.map((tag) => (
              <li key={tag} className="rounded-[5px] bg-hover px-1.5 py-1 text-caption leading-none font-medium text-fg-muted">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-2 text-body text-pretty text-fg-muted">{description}</p>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-lg bg-canvas pr-1 pl-3 shadow-[0_0_0_1px_var(--color-line)]">
            <code className="min-w-0 flex-1 truncate font-mono text-caption text-fg-muted" title={install}>
              <span className="text-fg-subtle select-none" aria-hidden="true">
                ${' '}
              </span>
              {install}
            </code>
            <CopyButton value={install} label={`Copy the install command for ${name}`} />
          </div>
          <a
            href={repo}
            className="press inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-solid px-3.5 text-ui font-medium whitespace-nowrap text-on-solid hover:bg-solid-hover"
          >
            View {name} on GitHub
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </article>
  )
}
