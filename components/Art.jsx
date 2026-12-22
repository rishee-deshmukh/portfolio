// The line art from the business card: four-point star, Libra glyph, the
// constellation and the signature. Everything draws in currentColor, so it
// follows the theme.
import { DOTS, LIBRA, PEN, SIG, STAR, STARS } from './art-paths'

// Draw-in order (globals.css): [shape, start delay in seconds]
const LINES = [
  ['M773 286L557 455', 0.15], ['M806 286L974 422', 0.15],
  ['M526 485L490 655', 0.55], ['M986 464L922 647', 0.55], ['M922 647L969 730', 0.95],
  ...LIBRA.split(/(?=M720 813)/).map((d) => [d, 1.3]),
]
// --d: when it appears, --t: length of one twinkle (uneven, so they never pulse together)
const delay = (s) => ({ '--d': `${s}s` })
const shine = (s, i) => ({ ...delay(s), '--t': `${2.6 + ((i * 5) % 7) * 0.45}s` })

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

// The Libra glyph, very large and faint, behind one section.
export function Watermark() {
  return (
    <svg className="watermark" viewBox="715 740 107 78" aria-hidden="true" focusable="false">
      <path d={LIBRA} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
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
          {LINES.map(([d, s]) => (
            <path key={d} className="draw" style={delay(s)} pathLength="1" d={d} />
          ))}
        </g>
        {STARS.map(([x, y, k], i) => (
          <path key={x} className="appear" style={shine(i ? 0.45 : 0, i)} fill="currentColor" transform={`translate(${x} ${y}) scale(${k})`} d={STAR} />
        ))}
        {DOTS.map(([x, y, r], i) => (
          // the first three dots end the lines; the rest are scattered and come out of order
          <circle key={`${x}-${y}`} className="appear" style={shine(i < 3 ? [1, 1, 1.35][i] : 0.2 + ((i * 7) % 11) / 10, i + 3)} cx={x} cy={y} r={r} fill="currentColor" />
        ))}
        {/* signature.png shows through "ink"; "pen" uncovers it along the writing route */}
        <mask id="sig-ink" maskUnits="userSpaceOnUse" {...SIG}>
          <image href="/signature.png" preserveAspectRatio="none" {...SIG} />
        </mask>
        <mask id="sig-pen" maskUnits="userSpaceOnUse" {...SIG}>
          <path className="pen" d={PEN} transform={`translate(${SIG.x} ${SIG.y}) scale(0.2)`} fill="none" stroke="#fff" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
        </mask>
        <g className="signed" mask="url(#sig-pen)">
          <rect fill="currentColor" mask="url(#sig-ink)" {...SIG} />
        </g>
      </svg>
    </div>
  )
}
