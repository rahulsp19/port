import { useEffect, useRef } from 'react'
import '../styles/magnifier.css'

export default function PixelMagnifier({ enabled, onClose }: { enabled: boolean; onClose: () => void }) {
  const lens = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('magnifier-enabled')
    const root = document.getElementById('root')!
    const surface = content.current!
    function refresh() {
      const clone = root.cloneNode(true) as HTMLElement
      clone.querySelectorAll('.pixel-lens, .magnifier-exit, iframe').forEach(node => node.remove())
      clone.removeAttribute('id'); clone.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'))
      clone.setAttribute('aria-hidden', 'true'); clone.inert = true
      clone.style.width = document.documentElement.clientWidth + 'px'
      clone.querySelectorAll<HTMLElement>('.site-header').forEach(node => { node.style.position = 'static' })
      surface.replaceChildren(clone)
    }
    refresh()
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const x = event.clientX, y = event.clientY
      lens.current!.style.display = 'block'
      lens.current!.style.left = x + 'px'; lens.current!.style.top = y + 'px'
      surface.style.transform = 'translate(' + (80 - (x + scrollX) * 2) + 'px,' + (80 - (y + scrollY) * 2) + 'px) scale(2)'
    }
    const leave = () => { if (lens.current) lens.current.style.display = 'none' }
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('pointermove', move); document.addEventListener('pointerleave', leave)
    window.addEventListener('resize', refresh); window.addEventListener('keydown', key)
    return () => {
      document.documentElement.classList.remove('magnifier-enabled')
      window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave)
      window.removeEventListener('resize', refresh); window.removeEventListener('keydown', key)
      surface.replaceChildren()
    }
  }, [enabled, onClose])
  return enabled ? <><div ref={lens} className="pixel-lens" aria-hidden="true"><div ref={content} className="pixel-lens-content" /></div><button type="button" className="magnifier-exit" onClick={onClose}>Exit magnifier · Esc</button></> : null
}
