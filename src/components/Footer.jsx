import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-1 py-8 text-[0.9375rem] text-ash md:flex-row md:justify-between md:gap-8">
        <p className="text-paper">{profile.name}</p>
        <p>{profile.designation}</p>
        <p>© {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
