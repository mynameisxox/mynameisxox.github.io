import ToolCard from '../components/ToolCard'
import { useTitle } from '../lib/site'
import { tools } from '../content/tools'

export default function Tools() {
  useTitle('Tools')

  return (
    <>
      <h1 className="text-title font-semibold tracking-[-0.02em]">Tools</h1>
      <p className="mt-3 max-w-[62ch] text-lede text-pretty text-fg-muted">
        Open-source tools I build for my own investigations.
      </p>
      <div className="mt-10 space-y-3">
        {tools.map((tool) => (
          <ToolCard key={tool.name} tool={tool} />
        ))}
      </div>
    </>
  )
}
