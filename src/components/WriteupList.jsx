import { Link } from 'react-router-dom'
import { formatMonth, languageName } from '../lib/writeups'

export default function WriteupList({ writeups }) {
  return (
    <ul className="-mx-2.5">
      {writeups.map((w) => (
        <li key={w.slug}>
          <Link
            to={`/writeups/${w.slug}`}
            className="press grid grid-cols-[1fr_auto] gap-x-4 gap-y-0.5 rounded-xl px-2.5 py-2.5 hover:bg-hover"
          >
            <span className="font-medium text-fg">
              {w.title}
              {w.lang !== 'en' && <LanguageBadge lang={w.lang} />}
            </span>
            <time dateTime={w.date} className="tabular text-ui leading-[inherit] text-fg-subtle">
              {formatMonth(w.date)}
            </time>
            <span className="col-span-2 text-ui text-fg-subtle">
              {[w.event, w.topics.join(', ')].filter(Boolean).join(' · ')}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function LanguageBadge({ lang }) {
  return (
    <span
      title={`Written in ${languageName(lang)}`}
      className="ml-2 inline-block rounded px-1 py-0.5 align-[2px] text-[10px] leading-none font-medium tracking-[0.04em] text-fg-subtle uppercase shadow-[0_0_0_1px_var(--color-line-strong)]"
    >
      <span aria-hidden="true">{lang}</span>
      <span className="sr-only">, in {languageName(lang)}</span>
    </span>
  )
}
