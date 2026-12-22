'use client'
import Link from 'next/link'
import ThemeToggle from './ThemeToggle'
import { Signature } from './Art'
import ResumeLink from './ResumeLink'
import { SITE } from '@/content/site'

// Next leaves the scroll alone when the link points at the page you are already on.
const toTop = (e) => {
  if (location.pathname === '/' && !(e.metaKey || e.ctrlKey || e.shiftKey)) window.scrollTo(0, 0)
}

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" onClick={toTop} className="logo" aria-label={`${SITE.name}, home`}><Signature /></Link>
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
