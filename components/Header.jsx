import Link from 'next/link'
import ThemeToggle from './ThemeToggle'
import Logo from './Logo'
import { SITE } from '@/content/site'

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo" aria-label={`${SITE.name}, home`}><Logo /></Link>
        <nav className="nav" aria-label="Primary">
          <Link href="/#work">Work</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#contact">Contact</Link>
          <a className="nav-resume" href={SITE.resume} target="_blank" rel="noopener noreferrer">Résumé ↓</a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
