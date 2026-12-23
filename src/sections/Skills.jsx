import { useState } from 'react'
import { projects } from '../data/projects'
import { skillGroups } from '../data/skills'
import { topics } from '../data/training'

// No percentages. Each skill points to where it was used or taught.
const evidence = (skill) => ({
  built: projects.filter((p) => p.stack.includes(skill)),
  taught: topics.filter((t) => t.skills.includes(skill)),
})

function Evidence({ skill }) {
  const { built, taught } = evidence(skill)
  return (
    <div aria-live="polite">
      <p className="font-display text-3xl font-medium tracking-tight text-lime lg:text-5xl">{skill}</p>
      {built.length > 0 && (
        <p className="mt-3 lg:mt-6">
          <span className="text-ash">Used in </span>
          {built.map((p, i) => (
            <span key={p.id}>
              {i > 0 && (i === built.length - 1 ? ' and ' : ', ')}
              <a href="#projects" className="underline decoration-moss underline-offset-4 hover:decoration-lime">{p.name}</a>
            </span>
          ))}
        </p>
      )}
      {taught.length > 0 && (
        <p className="mt-2">
          <span className="text-ash">Taught in </span>
          <a href="#training" className="font-serif text-xl italic underline decoration-moss underline-offset-4 hover:decoration-lime">{taught[0].name}</a>
        </p>
      )}
      {!built.length && !taught.length && <p className="mt-3 text-ash lg:mt-6">Part of my working toolkit.</p>}
    </div>
  )
}

export default function Skills() {
  const [selected, setSelected] = useState('React.js')
  return (
    <section id="skills" className="border-t border-line bg-ink-2">
      <div className="shell grid gap-x-8 py-24 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-y-14 lg:py-36">
        <div className="lg:col-span-4">
          <h2 className="font-display text-title font-medium">Technical skills</h2>
          <p className="mt-5 max-w-[32ch] text-ash">Choose a skill to see where I have used it or taught it.</p>
        </div>

        <div className="sticky top-16 z-10 -mx-[clamp(1.25rem,4vw,4rem)] mt-8 min-h-36 border-b border-line bg-ink-2 px-[clamp(1.25rem,4vw,4rem)] py-5 lg:static lg:order-last lg:col-span-4 lg:mx-0 lg:mt-0 lg:min-h-0 lg:border-0 lg:p-0 lg:row-start-2">
          <div className="lg:sticky lg:top-32"><Evidence skill={selected} /></div>
        </div>

        <div className="lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
          {skillGroups.map((group) => (
            <div key={group.number} className="grid gap-2 border-b border-line py-8 last:border-0 lg:first:pt-0">
              <h3 className="flex gap-4 text-ash"><span className="tabular-nums">{group.number}</span>{group.name}</h3>
              <ul className="-ml-1 flex flex-wrap gap-x-6 gap-y-0.5 lg:gap-x-9">
                {group.items.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      aria-pressed={selected === item}
                      onClick={() => setSelected(item)}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && setSelected(item)}
                      className={`min-h-11 px-1 font-display text-[clamp(1.5rem,2.75vw,2.6rem)] font-medium leading-tight tracking-[-0.03em] transition-colors ${selected === item ? 'text-lime' : 'text-paper'}`}
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
