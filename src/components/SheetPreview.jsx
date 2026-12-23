import { motion } from 'motion/react'

// An answer sheet. The marks fill in when it scrolls into view.
const COLUMNS = 4
const ROWS = 11
const answers = [2, 0, 3, 1, 1, 2, 0, 3, 2, 1, 0, 3, 1, 0, 2, 2, 3, 1, 0, 2, 1, 3, 0, 1, 2, 3, 0, 2, 1, 1, 3, 0, 2, 0, 1, 3, 2, 2, 0, 1, 3, 1, 0, 2]

export default function SheetPreview({ alt }) {
  return (
    <motion.svg
      viewBox="0 0 640 480"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={alt}
      className="h-full w-full bg-paper"
      initial="empty"
      whileInView="marked"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ staggerChildren: 0.025 }}
    >
      {answers.map((answer, i) => {
        const column = Math.floor(i / ROWS)
        const x = 52 + column * 142
        const y = 56 + (i % ROWS) * 37
        return (
          <g key={i}>
            <text x={x - 12} y={y + 4.5} textAnchor="end" fontSize="12" fill="#555c55">{i + 1}</text>
            {[0, 1, 2, 3].map((option) => (
              <circle key={option} cx={x + 8 + option * 27} cy={y} r="9.5" fill="none" stroke="#090B0A" strokeOpacity="0.45" />
            ))}
            <motion.circle
              cx={x + 8 + answer * 27}
              cy={y}
              r="9.5"
              fill={i === 16 ? '#557C42' : '#090B0A'}
              variants={{ empty: { opacity: 0 }, marked: { opacity: 1 } }}
            />
          </g>
        )
      })}
    </motion.svg>
  )
}
