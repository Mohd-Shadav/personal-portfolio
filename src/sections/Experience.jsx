import { useState } from 'react'
import { motion } from 'motion/react'
import { experience } from '../data/experience'
import { formatRange, span, toMonth, thisMonth } from '../lib/dates'

const range = span(experience)
const years = []
for (let m = range.from; m < range.to; m++) if (m % 12 === 0) years.push(m)
const fromTop = (month) => ((range.to - month) / range.length) * 100

// Roles drawn to scale, newest at the top, so the overlaps are visible.
function Scale({ active }) {
  return (
    <div className="relative h-full" aria-hidden="true">
      <p className="absolute -top-8 left-0 text-[0.9375rem] text-ash">Now</p>
      {years.map((m) => (
        <div key={m} className="absolute inset-x-0 border-t border-line" style={{ top: `${fromTop(m)}%` }}>
          <span className="absolute right-0 top-1 font-display text-[0.9375rem] text-ash">{m / 12}</span>
        </div>
      ))}
      {experience.map((job, i) => {
        const start = toMonth(job.start)
        const end = (job.end ? toMonth(job.end) : thisMonth()) + 1
        return (
          <motion.div
            key={job.id}
            className={`absolute w-[18%] origin-bottom transition-colors duration-500 ${active === job.id ? 'bg-lime' : 'bg-moss/45'}`}
            style={{ left: `${i * 24}%`, top: `${fromTop(end)}%`, height: `${((end - start) / range.length) * 100}%` }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: i * 0.15, ease: [0.2, 0.7, 0.2, 1] }}
          />
        )
      })}
      <p className="absolute -bottom-8 left-0 text-[0.9375rem] text-ash">May 2025</p>
    </div>
  )
}

export default function Experience() {
  const [active, setActive] = useState(experience[0].id)
  return (
    <section id="experience" className="border-t border-line">
      <div className="shell grid gap-x-8 py-24 lg:grid-cols-12 lg:py-36">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28 lg:flex lg:h-[calc(100vh-11rem)] lg:max-h-[44rem] lg:flex-col">
            <h2 className="font-display text-title font-medium">Experience</h2>
            <div className="mb-10 mt-20 hidden w-64 flex-1 lg:block">
              <Scale active={active} />
            </div>
          </div>
        </div>

        <ol className="mt-12 lg:col-span-7 lg:col-start-6 lg:mt-0">
          {experience.map((job) => (
            <motion.li
              key={job.id}
              onViewportEnter={() => setActive(job.id)}
              viewport={{ margin: '-48% 0px -48% 0px' }}
              className="relative border-l border-line pb-16 pl-7 last:pb-0 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:border-l-0 lg:border-t lg:py-14 lg:pl-0 lg:first:border-t-0 lg:last:pb-14"
            >
              <span className={`absolute -left-px top-1 h-12 w-0.5 lg:hidden ${job.end ? 'bg-moss' : 'bg-lime'}`} aria-hidden="true" />
              <p className="text-ash">{formatRange(job.start, job.end)}</p>
              <h3 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em]">{job.organization}</h3>
              <p className="mt-3 font-serif text-2xl italic text-paper/85">{job.title}</p>
              <ul className="mt-7 grid gap-x-8 sm:grid-cols-2">
                {job.points.map((point) => (
                  <li key={point} className="border-t border-line py-3 text-paper/80">{point}</li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
