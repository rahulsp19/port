import { useEffect, useState } from 'react'
import '../styles/calendar.css'

export default function PixelCalendar() {
  const [date, setDate] = useState(() => new Date())
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const sync = () => {
      clearTimeout(timer)
      const now = new Date()
      setDate(now)
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
      timer = setTimeout(sync, midnight.getTime() - now.getTime() + 50)
    }
    sync()
    const visible = () => { if (!document.hidden) sync() }
    document.addEventListener('visibilitychange', visible)
    window.addEventListener('focus', sync)
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', visible); window.removeEventListener('focus', sync) }
  }, [])
  const iso = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0')
  return <time className="pixel-calendar" dateTime={iso} aria-label={date.toLocaleDateString('en', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}>
    <span className="calendar-rings" aria-hidden="true"><i /><i /></span>
    <span className="calendar-month">{date.toLocaleDateString('en', { month: 'short' }).toUpperCase()}</span>
    <span className="calendar-day">{String(date.getDate()).padStart(2, '0')}</span>
    <span className="calendar-weekday">{date.toLocaleDateString('en', { weekday: 'short' }).toUpperCase()}</span>
  </time>
}
