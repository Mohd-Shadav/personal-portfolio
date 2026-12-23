import { memo } from 'react'

// A colourwork chart, one V-shaped stitch at a time.
const COLS = 28
const ROWS = 24
const W = 24
const H = 18

function tone(c, r) {
  const wave = Math.abs((c % 8) - 4)
  if (r % 12 === wave || r % 12 === wave + 1) return 1
  if (r % 12 === 8) return c % 2 ? 2 : 0
  if (r % 12 === 10) return 2
  return 0
}
const colors = ['#1f2620', '#557C42', '#A0A69F']

function KnitPreview({ alt }) {
  return (
    <svg viewBox={`0 0 ${COLS * W} ${ROWS * H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} className="h-full w-full bg-ink-2">
      <g fill="none" strokeWidth="8.5" strokeLinecap="round">
        {Array.from({ length: COLS * ROWS }, (_, i) => {
          const c = i % COLS
          const r = Math.floor(i / COLS)
          const t = tone(c, r)
          return (
            <path
              key={i}
              className="stitch"
              data-tone={t}
              style={{ '--c': c }}
              stroke={colors[t]}
              d={`M${c * W + 5} ${r * H - 2}l6 15M${c * W + 19} ${r * H - 2}l-6 15`}
            />
          )
        })}
      </g>
    </svg>
  )
}
export default memo(KnitPreview)
