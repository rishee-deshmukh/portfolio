import { Star } from './Art'
import ContactForm from './ContactForm'
import ResumeLink from './ResumeLink'
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'
import { SITE } from '@/content/site'

export default function Contact() {
  return (
    <section id="contact" className="band" aria-labelledby="contact-h">
      <div className="wrap">
        <div className="card">
          <div>
            <p className="label"><Star />Contact</p>
            <h2 id="contact-h">Let’s talk.</h2>
            <div className="band-links">
            <a className="email" href={`mailto:${SITE.email}`}><MailIcon /><span>{SITE.email}</span></a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon /><span>LinkedIn</span></a>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer"><GitHubIcon /><span>GitHub</span></a>
            <ResumeLink><DownloadIcon /><span>Résumé (PDF)</span></ResumeLink>
            </div>
          </div>
          {SITE.formspreeId ? (
            <ContactForm formId={SITE.formspreeId} />
          ) : (
            <p className="muted">The quickest way to reach me is by email.</p>
          )}
        </div>
      </div>
    </section>
  )
}
