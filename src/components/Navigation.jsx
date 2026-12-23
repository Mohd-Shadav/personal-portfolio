import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Download, Menu, X } from 'lucide-react'
import Button from './Button'
import { navigation } from '../data/navigation'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'

const ids = navigation.map((item) => item.id)

export default function Navigation() {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    const close = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const reset = () => desktop.matches && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', close)
    desktop.addEventListener('change', reset)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', close)
      desktop.removeEventListener('change', reset)
    }
  }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b border-line ${open ? 'bg-ink' : 'bg-ink/92 backdrop-blur-md'}`}>
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between">
        <a href="#home" onClick={() => setOpen(false)} className="font-display text-lg font-medium tracking-tight">
          {profile.name}
        </a>

        <ul className="hidden h-full gap-7 lg:flex">
          {navigation.map(({ id, label }) => (
            <li key={id} className="relative h-full">
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`flex h-full items-center text-[0.9375rem] transition-colors hover:text-paper ${active === id ? 'text-paper' : 'text-ash'}`}
              >
                {label}
              </a>
              {active === id && <motion.span layoutId="nav-active" className="absolute inset-x-0 -bottom-px h-0.5 bg-lime" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
            </li>
          ))}
          <li className="flex items-center">
            <a href={profile.resume} download className="flex h-10 items-center gap-2 border border-white/25 px-3.5 text-[0.9375rem] transition-colors hover:border-lime hover:text-lime">
              Resume <Download size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </li>
        </ul>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
          className="-mr-3 grid size-12 place-items-center lg:hidden"
        >
          {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="shell flex h-[calc(100dvh-4rem)] flex-col justify-center overflow-y-auto pb-10 lg:hidden">
          {navigation.map(({ id, label }) => (
            <li key={id} className="border-b border-line ">
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={`block py-3 font-display text-3xl tracking-tight ${active === id ? 'text-lime' : ''}`}
              >
                {label}
              </a>
            </li>
          ))}
          <li className="mt-6">
            <Button href={profile.resume} download variant="outline" icon={Download}>Download resume</Button>
          </li>
        </ul>
      )}
    </header>
  )
}
