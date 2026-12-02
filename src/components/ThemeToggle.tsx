import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
  const switching = useRef(false)
  async function toggle() {
    if (switching.current) return
    const next = theme === 'dark' ? 'light' : 'dark'
    const update = () => {
      document.documentElement.dataset.theme = next
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#fafafa' : '#080808')
      try { localStorage.setItem('rahul-theme-v1', next) } catch { /* Storage may be unavailable. */ }
      flushSync(() => setTheme(next))
    }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { update(); return }
    switching.current = true
    try { await document.startViewTransition(update).finished } catch { /* A skipped transition still applies its update. */ } finally { switching.current = false }
  }
  return <button className="theme-toggle nav-icon" type="button" onClick={toggle} aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme'}>{theme === 'dark' ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}</button>
}
