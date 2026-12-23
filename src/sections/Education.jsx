import { motion } from 'motion/react'
import { education } from '../data/education'
import { formatRange, span, thisMonth, toMonth } from '../lib/dates'

const range = span(education)
const from = Math.floor(range.from / 12) * 12
const to = Math.ceil(range.to / 12) * 12
const years = Array.from({ length: (to - from) / 12 }, (_, i) => from / 12 + i)

export default function Education() {
  return (
    <section id="education" className="shell py-24 lg:py-40">
      <h2 className="font-display text-title font-medium">Education</h2>

      {/* Bars on a shared year scale. Hidden on phones, where the dates below say the same. */}
      <div className="mt-20 hidden md:block" aria-hidden="true">
        <div className="relative h-36">
          {years.map((year, i) => (
            <div key={year} className="absolute inset-y-0 border-l border-line pl-2 text-[0.9375rem] text-ash" style={{ left: `${(i / years.length) * 100}%` }}>{year}</div>
          ))}
          {education.map((item, i) => {
            const start = toMonth(item.start)
            const end = (item.end ? toMonth(item.end) : thisMonth()) + 1
            return (
              <motion.div
                key={item.id}
                className={`absolute h-3 origin-left ${item.end ? 'bg-moss' : 'bg-lime'}`}
                style={{ left: `${((start - from) / (to - from)) * 100}%`, width: `${((end - start) / (to - from)) * 100}%`, top: `${3.25 + i * 1.75}rem` }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.2, ease: [0.2, 0.7, 0.2, 1] }}
              />
            )
          })}
        </div>
      </div>

      <ol className="mt-12 md:mt-6 md:grid md:grid-cols-[1.35fr_1fr_1fr]">
        {education.map((item) => (
          <li key={item.id} className="border-t border-line py-7 md:border-l md:border-t-0 md:py-2 md:pl-5 md:pr-6">
            <p className="text-ash">{formatRange(item.start, item.end)}</p>
            <h3 className="mt-3 font-display text-2xl font-medium leading-tight tracking-tight lg:text-[1.75rem]">{item.award}</h3>
            <p className="mt-3 text-paper/85">{item.institution}</p>
            {item.affiliation && <p className="text-ash">{item.affiliation}</p>}
            {item.note && <p className="mt-4 font-serif text-2xl italic text-lime">{item.note}</p>}
          </li>
        ))}
      </ol>
    </section>
  )
}
