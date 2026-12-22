'use client'
import { useEffect, useState } from 'react'
import { Star } from './Art'

const CHOICES = [['device', 'Auto'], ['light', 'Light'], ['dark', 'Dark']]

// Auto (follow the system), Light or Dark. The menu is a native popover, so it
// closes on an outside click or Escape without any code of ours.
// All three icons are in the markup; CSS shows the one for the active choice,
// so there is no flash or hydration mismatch.
export default function ThemeToggle() {
  const [theme, setTheme] = useState('device')

  // The init script in layout.jsx has already applied any saved choice.
  useEffect(() => setTheme(document.documentElement.dataset.theme || 'device'), [])

  const change = (next) => {
    const root = document.documentElement
    if (next === 'device') delete root.dataset.theme
    else root.dataset.theme = next
    setTheme(next)
    try {
      if (next === 'device') localStorage.removeItem('theme')
      else localStorage.setItem('theme', next)
    } catch (e) {}
  }

  const icon = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.6', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  return (
    <>
      <button type="button" className="theme-toggle" popoverTarget="theme-menu" aria-label="Theme">
        <svg {...icon} className="icon-device">
          <circle cx="12" cy="12" r="8" />
          <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
        </svg>
        <svg {...icon} className="icon-moon">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
        <svg {...icon} className="icon-sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      </button>
      <div id="theme-menu" className="theme-menu" popover="auto" role="group" aria-label="Theme">
        {CHOICES.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={theme === value} popoverTarget="theme-menu" popoverTargetAction="hide" onClick={() => change(value)}>
            <span>{label}</span>
            <Star />
          </button>
        ))}
      </div>
    </>
  )
}
