import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { DOTS, LIBRA, STAR, STARS } from '@/components/art-paths'

export const alt = 'Rishee Deshmukh, software engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Social preview card: the business-card line art, white on black.
export default async function OpengraphImage() {
  // Pinned: the default font in next/og changes between Next versions.
  const font = await readFile(join(process.cwd(), 'app/noto-sans-latin-400.ttf'))
  const signature = await readFile(join(process.cwd(), 'public/signature.png'), 'base64')
  const sky = `<svg xmlns="http://www.w3.org/2000/svg" width="770" height="625" viewBox="370 205 770 625" fill="#fff">
    <g stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M557 455L773 286M806 286L974 422M526 485L490 655M986 464L922 647L969 730"/><path d="${LIBRA}"/></g>
    ${STARS.map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="${STAR}"/>`).join('')}
    ${DOTS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}
  </svg>`

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', background: '#000', color: '#fff', padding: '0 64px 0 80px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: 560 }}>
          <div style={{ display: 'flex', fontSize: 22, letterSpacing: 8, color: '#A3A3A3', textTransform: 'uppercase' }}>
            Software engineer
          </div>
          <div style={{ display: 'flex', fontSize: 96, lineHeight: 1.136, marginTop: 28 }}>Rishee</div>
          <div style={{ display: 'flex', fontSize: 96, lineHeight: 1.136 }}>Deshmukh</div>
          <div style={{ display: 'flex', fontSize: 26, color: '#A3A3A3', marginTop: 40 }}>risheedeshmukh.com</div>
        </div>
        <div style={{ display: 'flex', position: 'relative', width: 496, height: 403 }}>
          <img src={`data:image/svg+xml;base64,${Buffer.from(sky).toString('base64')}`} width={496} height={403} />
          <img src={`data:image/png;base64,${signature}`} width={164} height={76} style={{ position: 'absolute', left: 169, top: 149 }} />
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Noto Sans', data: font, weight: 400 }] }
  )
}
