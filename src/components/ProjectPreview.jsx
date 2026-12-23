import { motion } from 'motion/react'
import KnitPreview from './KnitPreview'
import SheetPreview from './SheetPreview'

const drawings = { knit: KnitPreview, sheet: SheetPreview }

export default function ProjectPreview({ preview, className = '', style }) {
  const Drawing = drawings[preview.type]
  return (
    <motion.div
      className={`overflow-hidden bg-ink-2 ${className}`}
      style={style}
      initial={{ clipPath: 'inset(0% 0% 22% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {Drawing ? (
        <Drawing alt={preview.alt} />
      ) : (
        <img
          src={preview.src}
          srcSet={`${preview.small} 720w, ${preview.src} ${preview.width}w`}
          sizes="(min-width: 1024px) 45vw, 100vw"
          width={preview.width}
          height={preview.height}
          alt={preview.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top brightness-90 transition duration-700 group-hover:scale-[1.015] group-hover:brightness-100"
        />
      )}
    </motion.div>
  )
}
