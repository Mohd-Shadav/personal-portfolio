import { MotionConfig } from 'motion/react'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Training from './sections/Training'
import Education from './sections/Education'
import Contact from './sections/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#about" className="fixed left-4 top-4 z-50 -translate-y-24 bg-lime px-4 py-3 font-medium text-ink focus:translate-y-0">
        Skip to content
      </a>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Training />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
