import './globals.css'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SITE } from '@/content/site'
import Header from '@/components/Header'
import RevealObserver from '@/components/RevealObserver'

// Fallback only: Apple devices use San Francisco through the system font stack.
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })

const title = `${SITE.name} — ${SITE.role}`

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: `%s — ${SITE.name}` },
  description: SITE.description,
  authors: [{ name: SITE.name }],
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: 'website',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title, description: SITE.description },
}

// Tells the browser both themes exist, so a dark device gets a dark blank page
// while the stylesheet is still loading instead of a white flash.
export const viewport = { colorScheme: 'light dark' }

// Runs before first paint: restores a saved theme choice (otherwise the
// system setting applies through CSS) and flags that JS is available.
const initScript = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t}}catch(e){}document.documentElement.classList.add('js')`

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body>
        {/* star field behind every page (globals.css) */}
        <div className="sky" aria-hidden="true"><i /><i /><i /></div>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <RevealObserver />
        {/* Vercel Web Analytics: page views, no cookies */}
        <Analytics />
      </body>
    </html>
  )
}
