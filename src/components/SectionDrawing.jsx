import { motion } from 'motion/react'

// The hero sculpture as a drafting-table cross-section.
const R = 150
const plates = Array.from({ length: 9 }, (_, i) => {
  const y = (i - 4) * 32
  const half = Math.sqrt(R * R - y * y * 0.98)
  return { y: 200 + y - 13, half, bore: Math.min(66, half * 0.5) }
})

export default function SectionDrawing({ className = '' }) {
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" stroke="currentColor" aria-hidden="true">
      {plates.map(({ y, half, bore }, i) => (
        <motion.g
          key={i}
          initial={{ x: i % 2 ? 26 : -26, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: i * 0.05, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <rect x={200 - half} y={y} width={half - bore} height="26" />
          <rect x={200 + bore} y={y} width={half - bore} height="26" />
          {Array.from({ length: Math.floor((half - bore) / 9) }, (_, k) => (
            <path key={k} d={`M${200 - half + k * 9} ${y + 26}l9 -26M${200 + bore + k * 9} ${y + 26}l9 -26`} strokeWidth="0.5" />
          ))}
        </motion.g>
      ))}
      <circle cx="200" cy="200" r="52" fill="var(--color-lime)" stroke="none" />
      <path d="M200 20v360M20 200h360" strokeWidth="0.6" strokeDasharray="14 4 2 4" />
    </svg>
  )
}
