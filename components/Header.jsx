import Link from 'next/link'
import ThemeToggle from './ThemeToggle'
import Logo from './Logo'
import ResumeLink from './ResumeLink'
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
          <ResumeLink className="nav-resume">Résumé ↓</ResumeLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
