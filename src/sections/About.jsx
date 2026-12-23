import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import SectionDrawing from '../components/SectionDrawing'
import { profile } from '../data/profile'

function Word({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.28, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

// The statement brightens word by word as it is read down the page.
function Statement({ text }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })
  const words = text.split(' ')
  const className = 'font-display text-[clamp(1.9rem,4.3vw,4.25rem)] font-medium leading-[1.06] tracking-[-0.035em]'
  if (reduced) return <p className={className}>{text}</p>
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{word}</Word>
      ))}
    </p>
  )
}

export default function About() {
  const { about, portrait, name } = profile
  return (
    <section id="about" className="shell py-28 lg:py-44">
      <h2 className="mb-6 font-serif text-3xl italic text-ash">About me</h2>
      <Statement text={about.statement} />

      <div className="mt-16 grid gap-12 lg:mt-28 lg:grid-cols-12 lg:gap-8">
        <figure className="aspect-[4/5] overflow-hidden bg-ink-2 lg:col-span-5 lg:-ml-[clamp(1.25rem,4vw,4rem)]">
          {portrait ? (
            <img src={portrait} alt={`Portrait of ${name}`} width="900" height="1125" loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <div role="img" aria-label="Portrait to be added" className="grid h-full place-items-center">
              <SectionDrawing className="w-[88%] text-ash" />
            </div>
          )}
        </figure>

        <div className="flex flex-col justify-between gap-16 lg:col-span-6 lg:col-start-7">
          <div className="max-w-[34rem] space-y-6 text-lg text-paper/85 lg:text-xl lg:leading-relaxed">
            {about.paragraphs.map((text) => <p key={text}>{text}</p>)}
          </div>
          <dl>
            {about.highlights.map(({ label, value }) => (
              <div key={label} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[8rem_1fr]">
                <dt className="font-serif text-xl italic leading-7 text-lime">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
