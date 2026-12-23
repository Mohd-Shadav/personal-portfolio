import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react'
import Button from '../components/Button'
import { profile } from '../data/profile'

const links = [
  { label: 'LinkedIn', text: 'mohd-shadav-aa53aa28b', url: profile.linkedin },
  { label: 'GitHub', text: 'Mohd-Shadav', url: profile.github },
  { label: 'Portfolio', text: profile.portfolio.label, url: profile.portfolio.url },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="border-t border-line bg-ink-2">
      <div className="shell py-24 lg:py-40">
        <h2 className="leading-[0.95]">
          <span className="block font-serif text-[clamp(3rem,9vw,9rem)] italic tracking-[-0.025em] text-ash">Have an idea?</span>
          <span className="mt-2 block font-display text-[clamp(2.6rem,8vw,8rem)] font-medium tracking-[-0.055em]">Let’s build something meaningful.</span>
        </h2>

        <div className="mt-14 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="font-display text-[clamp(1.05rem,5.2vw,1.5rem)]">{profile.email}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={`mailto:${profile.email}?subject=Hello%20Mohd%20Shadav`} magnetic icon={Mail}>Contact Me</Button>
              <Button onClick={copy} variant="outline" icon={copied ? Check : Copy}>{copied ? 'Email copied' : 'Copy email'}</Button>
              <Button href={profile.resume} download variant="outline" icon={Download}>Download resume</Button>
            </div>
            <span className="sr-only" role="status">{copied ? 'Email address copied' : ''}</span>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {links.map(({ label, text, url }) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noreferrer" className="group grid grid-cols-[1fr_auto] items-center gap-x-4 border-t border-line py-4 transition-colors hover:text-lime sm:grid-cols-[8rem_1fr_auto]">
                  <span className="font-display text-xl font-medium">{label}</span>
                  <span className="order-last col-span-2 break-all text-ash sm:order-none sm:col-span-1">{text}</span>
                  <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
