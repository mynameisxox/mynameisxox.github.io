import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import ToolCard from '../components/ToolCard'
import WriteupList from '../components/WriteupList'
import { ArrowRight } from '../components/icons'
import { useTitle } from '../lib/site'
import { tools } from '../content/tools'
import { writeups } from '../lib/writeups'

const LATEST = 6

export default function Home() {
  useTitle(null)

  return (
    <>
      <h1 className="text-title font-semibold tracking-[-0.02em] text-balance">Aurélien J.</h1>
      <p className="mt-3 max-w-[62ch] text-lede text-pretty text-fg-muted">
        Computer science student in Paris, 21. I like <strong className="font-medium text-fg">OSINT</strong>: CTF
        challenges, geolocation puzzles, and the tools that solve them faster. Here are the tools I build and writeups
        of the challenges I’ve solved.
      </p>

      <section aria-labelledby="tools" className="mt-16">
        <SectionHeading id="tools">Tools</SectionHeading>
        <div className="space-y-3">
          {tools.map((tool) => (
            <ToolCard key={tool.name} tool={tool} />
          ))}
        </div>
      </section>

      <section aria-labelledby="writeups" className="mt-16">
        <SectionHeading id="writeups" count={writeups.length}>
          Writeups
        </SectionHeading>
        <WriteupList writeups={writeups.slice(0, LATEST)} />
        {writeups.length > LATEST && (
          <Link
            to="/writeups"
            className="press mt-3 inline-flex items-center gap-1.5 rounded-lg text-ui text-fg-muted hover:text-fg"
          >
            All {writeups.length} writeups
            <ArrowRight />
          </Link>
        )}
      </section>
    </>
  )
}
