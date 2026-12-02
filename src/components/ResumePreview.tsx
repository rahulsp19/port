import { useEffect, useRef } from 'react'
import { Download, X, ExternalLink } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import '../styles/resume.css'

export const openResumePreview = () => window.dispatchEvent(new Event('open-resume-preview'))
export default function ResumePreview() {
  const dialog = useRef<HTMLDialogElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  useEffect(() => {
    const open = () => {
      if (!dialog.current || dialog.current.open) return
      returnFocus.current = document.activeElement as HTMLElement
      dialog.current.showModal()
      document.documentElement.classList.add('resume-open')
    }
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape' && dialog.current?.open) dialog.current.close() }
    window.addEventListener('keydown', escape)
    window.addEventListener('open-resume-preview', open)
    return () => { window.removeEventListener('keydown', escape); window.removeEventListener('open-resume-preview', open); document.documentElement.classList.remove('resume-open') }
  }, [])
  return <dialog ref={dialog} className="resume-dialog" aria-labelledby="resume-title" aria-describedby="resume-description" onClose={() => { document.documentElement.classList.remove('resume-open'); returnFocus.current?.focus() }} onClick={event => { if (event.target === dialog.current) dialog.current?.close() }}>
    <div className="resume-panel">
      <div className="resume-floating-toolbar"><div><h2 id="resume-title">Résumé</h2><p id="resume-description">Rahul Pagidimarri · PDF</p></div><div className="resume-floating-actions"><a href={portfolio.links.resume} target="_blank" rel="noopener noreferrer" aria-label="Open original PDF"><ExternalLink size={17} aria-hidden="true" /></a><a href={portfolio.links.resume} download="Rahul-Pagidimarri-Resume.pdf" aria-label="Download résumé PDF"><Download size={17} aria-hidden="true" /><span>Download</span></a><button type="button" aria-label="Close résumé preview" autoFocus onClick={() => dialog.current?.close()}><X size={19} aria-hidden="true" /></button></div></div>
      <div className="resume-paper-scroll" tabIndex={0} role="region" aria-label="Scrollable résumé preview"><img src="/resume-preview-1.png" alt="Rahul Pagidimarri’s résumé, including education, projects, technical skills, and certifications. Open the PDF for the original document." width="1131" height="1600" /></div>

    </div>
  </dialog>
}
