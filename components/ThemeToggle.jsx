'use client'
import { useEffect, useState } from 'react'

// A native select laid over an icon: Device (follow the system), Light or Dark.
// All three icons are in the markup; CSS shows the one for the active choice,
// so there is no flash or hydration mismatch.
export default function ThemeToggle() {
  const [theme, setTheme] = useState('device')

  // The init script in layout.jsx has already applied any saved choice.
  useEffect(() => setTheme(document.documentElement.dataset.theme || 'device'), [])

  const change = (e) => {
    const next = e.target.value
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
    <span className="theme-toggle">
      <svg {...icon} className="icon-device">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
      <svg {...icon} className="icon-moon">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
      <svg {...icon} className="icon-sun">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <select value={theme} onChange={change} aria-label="Theme">
        <option value="device">Device theme</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </span>
  )
}
