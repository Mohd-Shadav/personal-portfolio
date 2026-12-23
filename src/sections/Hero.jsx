import { lazy, Suspense, useMemo, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowDownRight, Mail } from 'lucide-react'
import Button from '../components/Button'
import ErrorBoundary from '../components/ErrorBoundary'
import { profile } from '../data/profile'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { canRender3D } from '../lib/webgl'

const HeroScene = lazy(() => import('../three/HeroScene'))

const voices = {
  build: 'font-display font-medium tracking-[-0.045em]',
  teach: 'font-serif italic text-[1.12em] leading-[0.95] tracking-[-0.02em]',
}

export default function Hero() {
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)
  const [supported, setSupported] = useState(useMemo(canRender3D, []))
  const still = useReducedMotion()
  const lite = useMediaQuery('(max-width: 1023px)')

  return (
    <section id="home" className="relative isolate flex min-h-svh flex-col overflow-hidden pt-16">
      {/* Sculpture: above the text on phones, bleeding in from the right on desktop. */}
      <div className="relative -mb-6 h-[36svh] min-h-64 md:h-[46svh] lg:absolute lg:inset-y-0 lg:-right-[10%] lg:mb-0 lg:h-auto lg:w-[58%]">
        <img
          src="images/sculpture.webp"
          width="1100"
          height="1100"
          alt=""
          className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${ready ? 'opacity-0' : ''}`}
        />
        {supported && (
          <ErrorBoundary onError={() => { setSupported(false); setReady(false) }}>
            <Suspense fallback={null}>
              <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? '' : 'opacity-0'}`} aria-hidden="true">
                <HeroScene open={open} still={still} lite={lite} onReady={() => setReady(true)} />
              </div>
            </Suspense>
          </ErrorBoundary>
        )}
      </div>

      <div className="shell relative z-10 flex flex-1 flex-col justify-end pb-8 lg:pb-10">
        <div className="lg:my-auto lg:pt-6">
          <p className="mb-5 flex items-center gap-3 text-[0.9375rem] text-ash lg:mb-8">
            <span className="size-2 rounded-full bg-lime" aria-hidden="true" />
            {profile.status}
          </p>
          <h1 className="text-[clamp(2.35rem,10.4vw,3.6rem)] leading-[1.0] lg:text-[clamp(2.9rem,4.75vw,6rem)]">
            {profile.headline.map(({ text, voice }) => (
              <span key={text} className={`block ${voices[voice]}`}>{text}</span>
            ))}
          </h1>
          <p className="mt-6 max-w-[46ch] text-paper/80 lg:mt-8 lg:text-lg">{profile.intro}</p>
          <div className="mt-7 flex flex-wrap gap-2 sm:gap-3 lg:mt-9">
            <Button href="#projects" magnetic icon={ArrowDownRight}>Explore My Work</Button>
            <Button href="#contact" magnetic variant="outline" icon={Mail}>Let’s Connect</Button>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-4">
          <p className="font-display text-[0.9375rem] font-medium text-paper">{profile.role}</p>
          {supported && (
            <button
              type="button"
              aria-pressed={open}
              onClick={() => setOpen(!open)}
              className="min-h-11 border-b border-lime font-serif text-xl italic text-paper hover:text-lime"
            >
              {open ? 'Put it back together' : 'Take it apart'}
            </button>
          )}
          <a href="#about" className="hidden items-center gap-2 text-[0.9375rem] text-ash hover:text-paper sm:flex">
            Scroll <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
