'use client'
import { useState } from 'react'

// A role's bullets. On phones only the first two show until "More" is tapped;
// the CSS does the hiding, so wider screens, print and no-JS get the full list.
export default function Bullets({ items, about }) {
  const [open, setOpen] = useState(false)
  const toggle = (e) => {
    const button = e.currentTarget
    setOpen(!open)
    // collapsing pulls the page up from under the reader
    if (open) requestAnimationFrame(() => button.scrollIntoView({ block: 'nearest' }))
  }
  return (
    <>
      <ul className={open ? 'bullets open' : 'bullets'}>
        {items.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      {items.length > 2 && (
        <button type="button" className="more" aria-expanded={open} onClick={toggle}>
          {open ? 'Less' : `More (${items.length - 2})`}
          <span className="sr-only"> about {about}</span>
        </button>
      )}
    </>
  )
}
