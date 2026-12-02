import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/wordmark.css'

const names = [
  { text: 'rahul', lang: 'en', duration: 5000 },
  { text: 'రాహుల్', lang: 'te', duration: 1500 },
  { text: 'ராகுல்', lang: 'ta', duration: 1500 },
  { text: 'ರಾಹುಲ್', lang: 'kn', duration: 1500 },
  { text: 'राहुल', lang: 'hi', duration: 1500 },
] as const

export default function Wordmark() {
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(() => !document.hidden)

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => setReduced(media.matches)
    const updateVisibility = () => setVisible(!document.hidden)
    media.addEventListener('change', updateMotion)
    document.addEventListener('visibilitychange', updateVisibility)
    return () => {
      media.removeEventListener('change', updateMotion)
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [])

  useEffect(() => {
    if (hovered || reduced || !visible) return
    const timer = window.setTimeout(() => setIndex(current => (current + 1) % names.length), names[index].duration)
    return () => window.clearTimeout(timer)
  }, [index, hovered, reduced, visible])

  const shown = reduced ? 0 : index
  return (
      <Link to="/" aria-label="Rahul.dev — Home" className="wordmark" onPointerEnter={event => { if (event.pointerType === 'mouse') { setIndex(0); setHovered(true) } }} onPointerLeave={() => setHovered(false)} onFocus={() => { setIndex(0); setHovered(true) }} onBlur={() => setHovered(false)}>
        <span className="wordmark-name" lang={names[shown].lang} aria-hidden="true">{names[shown].text}</span>
        <span aria-hidden="true">.dev</span>
      </Link>
  )
}
