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
  const dialog = useRef(null)

  useEffect(() => {
    if (!open) return
    const opener = trigger.current
    // showModal() makes the page behind inert and closes on Escape.
    dialog.current.showModal()
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    return () => {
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
          <dialog
            ref={dialog}
            className="resume-modal"
            aria-label="Résumé"
            onClose={() => setOpen(false)}
            onClick={(e) => e.target === e.currentTarget && setOpen(false)}
          >
            <div className="resume-panel">
              <div className="resume-bar">
                <span className="resume-title">Résumé</span>
                <a className="resume-btn" href={SITE.resume} download aria-label="Download résumé"><DownloadIcon /></a>
                <button type="button" className="resume-btn" ref={closeBtn} onClick={() => setOpen(false)} aria-label="Close résumé"><CloseIcon /></button>
              </div>
              <iframe className="resume-frame" title="Résumé (PDF)" src={`${SITE.resume}#toolbar=0&navpanes=0&view=FitH`} />
            </div>
          </dialog>,
          document.body
        )}
    </>
  )
}
