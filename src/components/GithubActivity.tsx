import { useEffect, useState, type CSSProperties } from 'react'
import { portfolio } from '../data/portfolio'
import '../styles/integrations.css'

type Day = { date: string; count: number; level: number }
export default function GithubActivity() {
  const [days, setDays] = useState<Day[]>([])
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')
  const [attempt, setAttempt] = useState(0)
  const [selectedDay, setSelectedDay] = useState<Day | null>(null)
  const username = portfolio.integrations.githubUsername
  useEffect(() => {
    const controller = new AbortController()
    if (!days.length) setState('loading')
    fetch('https://github-contributions-api.jogruber.de/v4/' + username + '?y=last', { signal: controller.signal, cache: 'no-store' })
      .then(response => { if (!response.ok) throw new Error('Unavailable'); return response.json() })
      .then((data: { contributions: Day[] }) => {
        if (!Array.isArray(data.contributions) || !data.contributions.length || data.contributions.some(day => !/^\d{4}-\d{2}-\d{2}$/.test(day.date) || !Number.isFinite(day.count) || !Number.isInteger(day.level) || day.level < 0 || day.level > 4)) throw new Error('Invalid activity data')
        setDays(data.contributions); setState('ready')
      }).catch(() => { if (!controller.signal.aborted) setState('error') })
    return () => controller.abort()
  }, [username, attempt])
  useEffect(() => {
    const refresh = () => { if (document.visibilityState === 'visible') setAttempt(value => value + 1) }
    const interval = window.setInterval(refresh, 5 * 60 * 1000)
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => { window.clearInterval(interval); window.removeEventListener('focus', refresh); document.removeEventListener('visibilitychange', refresh) }
  }, [])
  const total = days.reduce((sum, day) => sum + day.count, 0)
  const offset = days.length ? new Date(days[0].date + 'T00:00:00Z').getUTCDay() : 0
  const todayCount = days.find(day => day.date === new Date().toISOString().slice(0, 10))?.count ?? 0
  const weeks = Math.ceil((offset + days.length) / 7)
  const months: { label: string; column: number }[] = []
  days.forEach((day, index) => {
    const date = new Date(day.date + 'T00:00:00Z')
    const column = Math.floor((offset + index) / 7) + 1
    if ((index === 0 || date.getUTCDate() === 1) && (!months.length || column > months[months.length - 1].column)) months.push({ label: date.toLocaleDateString('en', { month: 'short', timeZone: 'UTC' }), column })
  })
  return <section id="github-activity" className="editorial-section" aria-labelledby="github-heading">
    <div className="editorial-heading"><h2 id="github-heading">GitHub Activity</h2></div>
    <div className="section-content github-content">
      <div className="activity-top"><a href={portfolio.links.github} target="_blank" rel="noopener noreferrer"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m17 2 6 3v14l-6 3L8 14l-5 4-3-2 5-4-5-4 3-2 5 4 9-8Zm0 5-6 5 6 5V7Z" /></svg>{todayCount > 0 ? 'Coded today!' : 'View GitHub activity'}</a></div>
      {state === 'loading' && <p role="status" className="activity-message">Loading contributions…</p>}
      {state === 'error' && <div className="activity-message" role="status"><p>Activity is temporarily unavailable.</p><button type="button" onClick={() => setAttempt(value => value + 1)}>Try again</button></div>}
      {state === 'ready' && <>
        <div className="activity-scroll" tabIndex={0} role="region" aria-label="Scrollable GitHub contribution calendar">
          <div className="calendar-layout" style={{ '--weeks': weeks } as CSSProperties}><div className="calendar-months" aria-hidden="true">{months.map((month, index) => <span key={index} style={{ gridColumn: month.column }}>{month.label}</span>)}</div><div className="calendar-weekdays" aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div><div className="contribution-grid" role="group" aria-label={total + ' contributions over the last 12 months.'}>
            {Array.from({ length: offset }, (_, index) => <span key={'blank-' + index} />)}
            {days.map((day, index) => <button type="button" key={day.date} className={'contribution-cell level-' + day.level} aria-label={day.date + ': ' + day.count + ' contributions'} onPointerEnter={() => setSelectedDay(day)} onPointerLeave={event => { if (event.pointerType === 'mouse') setSelectedDay(null) }} onFocus={() => setSelectedDay(day)} onBlur={() => setSelectedDay(null)} onClick={() => setSelectedDay(day)} tabIndex={selectedDay ? (selectedDay.date === day.date ? 0 : -1) : (index === days.length - 1 ? 0 : -1)} onKeyDown={event => {
              const change = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[event.key]
              if (change !== undefined) { event.preventDefault(); const next = Math.max(0, Math.min(days.length - 1, index + change)); const buttons = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('button'); buttons?.[next]?.focus() }
            }} />)}
          </div></div>
        </div>
        <div className="activity-bottom"><p aria-live="polite">{selectedDay ? `${selectedDay.count} ${selectedDay.count === 1 ? 'contribution' : 'contributions'} on ${selectedDay.date}` : `${todayCount} ${todayCount === 1 ? 'contribution' : 'contributions'} today`}</p><div className="activity-legend" aria-hidden="true">Less {[0,1,2,3,4].map(level => <span className={'contribution-cell level-' + level} key={level} />)} More</div></div>
      </>}
    </div>
  </section>
}

