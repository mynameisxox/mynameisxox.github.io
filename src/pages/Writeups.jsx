import WriteupList from '../components/WriteupList'
import SectionHeading from '../components/SectionHeading'
import { useTitle } from '../lib/site'
import { writeups } from '../lib/writeups'

/* Every writeup, newest first, grouped by year. */
export default function Writeups() {
  useTitle('Writeups')

  const years = new Map()
  for (const w of writeups) {
    const year = w.date.slice(0, 4) || 'Undated'
    years.set(year, [...(years.get(year) ?? []), w])
  }

  return (
    <>
      <h1 className="text-title font-semibold tracking-[-0.02em]">Writeups</h1>
      <p className="mt-3 max-w-[62ch] text-lede text-pretty text-fg-muted">
        OSINT challenges from CTFs and Bellingcat puzzles, solved step by step. The flag stays hidden until you ask
        for it.
      </p>

      {[...years].map(([year, items]) => (
        <section key={year} aria-labelledby={`year-${year}`} className="mt-14">
          <SectionHeading id={`year-${year}`} count={items.length}>
            {year}
          </SectionHeading>
          <WriteupList writeups={items} />
        </section>
      ))}
    </>
  )
}
