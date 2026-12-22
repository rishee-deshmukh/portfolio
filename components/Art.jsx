// The line art from the business card: four-point star, Libra glyph, the
// constellation and the signature. Everything draws in currentColor, so it
// follows the theme.
import { DOTS, LIBRA, STAR, STARS } from './art-paths'

export function Star() {
  return (
    <svg className="star" viewBox="-41 -46 82 92" aria-hidden="true" focusable="false">
      <path fill="currentColor" d={STAR} />
    </svg>
  )
}

export function Libra() {
  return (
    <svg className="libra" viewBox="715 740 107 78" aria-hidden="true" focusable="false">
      <path d={LIBRA} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export function Signature() {
  return <span className="sig" aria-hidden="true" />
}

export function Constellation() {
  return (
    <div className="constellation" aria-hidden="true">
      <svg viewBox="370 205 770 625" focusable="false">
        <g stroke="currentColor" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M557 455L773 286M806 286L974 422M526 485L490 655M986 464L922 647L969 730" />
          <path d={LIBRA} />
        </g>
        {STARS.map(([x, y, k]) => (
          <path key={x} fill="currentColor" transform={`translate(${x} ${y}) scale(${k})`} d={STAR} />
        ))}
        {DOTS.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="currentColor" />
        ))}
      </svg>
      <Signature />
    </div>
  )
}
