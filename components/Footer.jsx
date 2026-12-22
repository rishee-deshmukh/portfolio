import { Libra } from './Art'
import { SITE } from '@/content/site'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Libra />
        <span>© {new Date().getFullYear()} {SITE.name}</span>
      </div>
    </footer>
  )
}
