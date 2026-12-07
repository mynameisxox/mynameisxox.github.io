import { Link, useParams } from 'react-router-dom'
import Flag from '../components/Flag'
import Markdown from '../components/Markdown'
import { ChevronLeft } from '../components/icons'
import { useTitle } from '../lib/site'
import { findWriteup, formatDay, languageName } from '../lib/writeups'
import NotFound from './NotFound'

export default function Writeup() {
  const { slug } = useParams()
  const found = findWriteup(slug)
  useTitle(found?.writeup.title ?? 'Not found')

  if (!found) return <NotFound what="writeup" />

  const { writeup: w, newer, older } = found

  return (
    <>
      <Link
        to="/writeups"
        className="press -mt-2 -ml-2.5 inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-ui text-fg-subtle hover:bg-hover hover:text-fg"
      >
        <ChevronLeft />
        All writeups
      </Link>

      <article lang={w.lang} className="mt-5">
        <header>
          <h1 lang={w.lang === 'en' ? undefined : 'en'} className="text-title font-semibold tracking-[-0.02em] text-balance">
            {w.title}
          </h1>
          <p lang="en" className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-ui text-fg-subtle">
            {[
              w.event,
              w.topics.join(', '),
              w.date && <time dateTime={w.date}>{formatDay(w.date)}</time>,
              `${w.minutes} min read`,
              w.lang !== 'en' && `In ${languageName(w.lang)}`,
            ]
              .filter(Boolean)
              .map((part, i) => (
                <span key={i} className="inline-flex gap-2">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-line-strong">
                      ·
                    </span>
                  )}
                  {part}
                </span>
              ))}
          </p>
        </header>

        {w.challenge && (
          <section
            aria-label="Challenge"
            className="mt-8 rounded-xl bg-surface px-4 py-3.5 shadow-[0_0_0_1px_var(--color-line)] sm:px-5 sm:py-4"
          >
            <h2 lang="en" className="mb-2 text-caption font-medium text-fg-subtle">
              Challenge
            </h2>
            <Markdown className="article article-compact">{w.challenge}</Markdown>
          </section>
        )}

        <Markdown className="article mt-8 max-w-[68ch]">{w.content}</Markdown>

        {w.flag && <Flag value={w.flag} />}
      </article>

      {(newer || older) && (
        <nav aria-label="More writeups" className="mt-14 grid gap-2 sm:grid-cols-2">
          {older ? <Neighbour writeup={older} label="Previous" /> : <span className="hidden sm:block" />}
          {newer && <Neighbour writeup={newer} label="Next" align="end" />}
        </nav>
      )}
    </>
  )
}

function Neighbour({ writeup, label, align }) {
  return (
    <Link
      to={`/writeups/${writeup.slug}`}
      className={`press rounded-xl px-4 py-3 shadow-[0_0_0_1px_var(--color-line)] hover:bg-hover ${
        align === 'end' ? 'sm:text-end' : ''
      }`}
    >
      <span className="block text-caption text-fg-subtle">{label}</span>
      <span className="font-medium">{writeup.title}</span>
    </Link>
  )
}
