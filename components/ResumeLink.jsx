'use client'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { SITE } from '@/content/site'
import { CloseIcon, DownloadIcon } from './Icons'

// Opens the résumé in an overlay on top of the page. Touch devices and browsers
// without an inline PDF viewer fall back to a normal new-tab link, because phone
// browsers show only page 1 of an embedded PDF. Without JS it is also that link.
export default function ResumeLink({ className, children }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  const closeBtn = useRef(null)

  useEffect(() => {
    if (!open) return
    const opener = trigger.current
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      opener?.focus()
    }
  }, [open])

  const onClick = (e) => {
    if (navigator.pdfViewerEnabled && !window.matchMedia('(pointer: coarse)').matches) {
      e.preventDefault()
      setOpen(true)
    }
  }

  return (
    <>
      <a ref={trigger} className={className} href={SITE.resume} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {children}
      </a>
      {open &&
        createPortal(
          <div className="resume-modal" onClick={() => setOpen(false)}>
            <div className="resume-panel" role="dialog" aria-modal="true" aria-label="Résumé" onClick={(e) => e.stopPropagation()}>
              <div className="resume-bar">
                <span className="resume-title">Résumé</span>
                <a className="resume-btn" href={SITE.resume} download aria-label="Download résumé"><DownloadIcon /></a>
                <button type="button" className="resume-btn" ref={closeBtn} onClick={() => setOpen(false)} aria-label="Close résumé"><CloseIcon /></button>
              </div>
              <iframe className="resume-frame" title="Résumé (PDF)" src={`${SITE.resume}#toolbar=0&navpanes=0&view=FitH`} />
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
