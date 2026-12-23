import { ArrowUpRight, CodeXml } from 'lucide-react'
import Button from '../components/Button'
import ProjectPreview from '../components/ProjectPreview'
import { projects } from '../data/projects'

function Title({ project }) {
  return (
    <header>
      <p className="font-display text-lg text-lime">{project.number}</p>
      <h3 className="mt-1 font-display text-[clamp(2.5rem,5vw,5rem)] font-medium leading-[0.95] tracking-[-0.05em]">{project.name}</h3>
      <p className="mt-3 font-serif text-2xl italic text-ash">{project.kind}</p>
    </header>
  )
}

function Details({ project }) {
  return (
    <div>
      <p className="max-w-[36rem] text-lg text-paper/85">{project.description}</p>
      {project.features?.length > 0 && (
        <ul className="mt-5 max-w-[36rem] list-disc space-y-1 pl-5 text-paper/80 marker:text-moss">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
      )}
      <dl className="mt-8 max-w-[36rem]">
        <div className="grid gap-1 border-t border-line py-3.5 sm:grid-cols-[7rem_1fr]">
          <dt className="text-ash">My role</dt>
          <dd>{project.role}</dd>
        </div>
        {project.stack.length > 0 && (
          <div className="grid gap-1 border-y border-line py-3.5 sm:grid-cols-[7rem_1fr]">
            <dt className="text-ash">Built with</dt>
            <dd>{project.stack.join(', ')}</dd>
          </div>
        )}
      </dl>
      <div className="mt-7 flex flex-wrap gap-3">
        {project.liveUrl ? (
          <Button href={project.liveUrl} icon={ArrowUpRight} aria-label={`View project: ${project.name}`}>View Project</Button>
        ) : (
          <Button href="#contact" variant="outline" aria-label={`Ask about ${project.name}`}>Ask about this project</Button>
        )}
        {project.githubUrl && (
          <Button href={project.githubUrl} variant="outline" icon={CodeXml} aria-label={`${project.name} on GitHub`}>GitHub</Button>
        )}
      </div>
    </div>
  )
}

// Every project: preview on one side, details on the other. The side switches each row.
function ProjectRow({ project, flip }) {
  const { preview } = project
  const isImage = preview.type === 'image'
  return (
    <div className="shell grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <ProjectPreview
        preview={preview}
        className={`${isImage ? '' : 'aspect-[4/3]'} lg:col-span-6 ${flip ? 'lg:order-last' : ''}`}
        style={isImage ? { aspectRatio: `${preview.width} / ${preview.height}` } : undefined}
      />
      <div className="space-y-10 lg:col-span-6">
        <Title project={project} />
        <Details project={project} />
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="border-t border-line pt-24 lg:pt-36">
      <div className="shell mb-16 lg:mb-24">
        <h2 className="max-w-[14ch] font-serif text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.98] tracking-[-0.02em]">Selected projects</h2>
      </div>
      <div className="mx-auto max-w-[110rem] space-y-28 pb-28 lg:space-y-48 lg:pb-44">
        {projects.map((project, i) => (
          <article key={project.id} className="group"><ProjectRow project={project} flip={i % 2 === 1} /></article>
        ))}
      </div>
    </section>
  )
}
