import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { lesson, topics } from '../data/training'

// Code on the left, the explanation in the margin: the job in one picture.
function Lesson() {
  const [index, setIndex] = useState(0)
  const step = lesson.steps[index]
  const last = lesson.steps.length - 1
  const control = 'grid size-12 place-items-center border border-ink/30 transition-colors hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-30'

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] border border-ink/25 lg:grid-cols-[1.25fr_1fr]">
      <div className="bg-ink p-5 text-paper sm:p-8 lg:p-10">
        <h3 className="font-display text-xl font-medium">{lesson.title}</h3>
        <pre className="mt-6 overflow-x-auto font-code text-[0.875rem] leading-8 sm:text-base sm:leading-9">
          <code>
            {step.code.map((line, i) => (
              <span
                key={i}
                className={`block border-l-2 pl-4 transition-all duration-300 ${step.focus.includes(i) ? 'border-lime text-paper' : 'border-transparent text-ash/60'}`}
              >
                {line}
              </span>
            ))}
          </code>
        </pre>
        <p className="mt-6 flex gap-4 border-t border-line pt-4 font-code text-[0.9375rem]">
          <span className="text-ash">Output</span>
          <span className={index === last ? 'text-lime' : ''}>{step.output ?? 'not run yet'}</span>
        </p>
      </div>

      <div className="flex flex-col justify-between gap-8 p-5 sm:p-8 lg:p-10">
        <div className="min-h-52 sm:min-h-40" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="font-serif text-[clamp(1.6rem,2.3vw,2.2rem)] leading-[1.2]"
            >
              {step.note}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" className={control} disabled={index === 0} onClick={() => setIndex(index - 1)} aria-label="Previous step"><ArrowLeft size={20} strokeWidth={1.5} /></button>
          <button type="button" className={control} disabled={index === last} onClick={() => setIndex(index + 1)} aria-label="Next step"><ArrowRight size={20} strokeWidth={1.5} /></button>
          <p className="ml-2 tabular-nums">Step {index + 1} of {lesson.steps.length}</p>
        </div>
      </div>
    </div>
  )
}

export default function Training() {
  return (
    <section id="training" className="on-paper bg-paper text-ink">
      <div className="shell py-24 lg:py-36">
        <h2 className="max-w-[15ch] font-serif text-[clamp(3rem,8.4vw,8rem)] leading-[0.92] tracking-[-0.025em]">
          I build it, then I teach how it works.
        </h2>
        <p className="mb-14 mt-8 max-w-[38rem] text-lg lg:mb-20 lg:ml-[33.333%] lg:text-xl">
          As a technical trainer I mentor students in programming and full-stack development, from first programs to debugging real code. Here is a small example of how a lesson goes.
        </p>
        <Lesson />

        <div className="mt-20 grid gap-8 lg:mt-28 lg:grid-cols-12">
          <h3 className="font-display text-3xl font-medium tracking-tight lg:col-span-4 lg:text-4xl">What I teach</h3>
          <ul className="lg:col-span-8 lg:columns-2 lg:gap-8">
            {topics.map(({ name }) => (
              <li key={name} className="break-inside-avoid border-t border-ink/20 py-3.5 font-serif text-2xl leading-tight lg:text-[1.7rem]">{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
