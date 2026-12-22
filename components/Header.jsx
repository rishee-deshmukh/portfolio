import Link from 'next/link'
import ThemeToggle from './ThemeToggle'
import { Signature } from './Art'
import ResumeLink from './ResumeLink'
import { SITE } from '@/content/site'

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo" aria-label={`${SITE.name}, home`}><Signature /></Link>
        <nav className="nav" aria-label="Primary">
          <Link href="/#work">Work</Link>
          <Link href="/#experience" className="nav-exp">Experience</Link>
          <Link href="/#contact">Contact</Link>
          <ResumeLink className="nav-resume">Résumé ↓</ResumeLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
