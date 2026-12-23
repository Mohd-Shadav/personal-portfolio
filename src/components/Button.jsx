import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

const styles = {
  solid: 'bg-lime text-ink hover:bg-paper',
  outline: 'border border-white/25 text-paper hover:border-lime hover:text-lime',
}

// A link or a button with one look. `magnetic` lets it lean toward the pointer.
export default function Button({ href, variant = 'solid', magnetic = false, icon: Icon, children, className = '', ...rest }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 })
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 })

  const move = (event) => {
    if (!magnetic || reduced || event.pointerType !== 'mouse') return
    const box = ref.current.getBoundingClientRect()
    x.set((event.clientX - box.left - box.width / 2) * 0.22)
    y.set((event.clientY - box.top - box.height / 2) * 0.3)
  }
  const leave = () => { x.set(0); y.set(0) }

  const Tag = href ? motion.a : motion.button
  const external = href?.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {}

  return (
    <Tag
      ref={ref}
      href={href}
      type={href ? undefined : 'button'}
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ x, y }}
      className={`inline-flex min-h-12 items-center gap-2 px-4 font-display text-[0.9375rem] font-medium transition-colors sm:gap-2.5 sm:px-6 sm:text-[1.0625rem] ${styles[variant]} ${className}`}
      {...external}
      {...rest}
    >
      {children}
      {Icon && <Icon size={18} strokeWidth={1.75} aria-hidden="true" />}
    </Tag>
  )
}
