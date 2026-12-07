import ProjectCard from '../components/ProjectCard'
import { useTitle } from '../lib/site'
import { projects } from '../content/projects'

export default function Projects() {
  useTitle('Projects')

  return (
    <>
      <h1 className="text-title font-semibold tracking-[-0.02em]">Projects</h1>
      <p className="mt-3 max-w-[62ch] text-lede text-pretty text-fg-muted">
        What I build around OSINT: tools for investigations, and experiments with open data.
      </p>
      <div className="mt-10 space-y-3">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </>
  )
}
