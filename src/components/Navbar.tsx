import { useRef, useState, useCallback } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import PixelMagnifier from './PixelMagnifier'
import Wordmark from './Wordmark'
import ThemeToggle from './ThemeToggle'
import CommandMenu from './CommandMenu'
import '../styles/navigation.css'

export default function Navbar() {
  const [openPath, setOpenPath] = useState<string | null>(null)
  const [magnifier, setMagnifier] = useState(false)
  const stopMagnifier = useCallback(() => setMagnifier(false), [])
  const more = useRef<HTMLDetailsElement>(null)
  const { pathname } = useLocation()
  const open = openPath === pathname
  const close = () => { setOpenPath(null); if (more.current) more.current.open = false }
  return <header className="site-header"><nav className="page-column navbar" aria-label="Main navigation">
    <Wordmark />
    <div className="nav-controls">
      <div className="desktop-nav"><NavLink to="/" end>Home</NavLink><NavLink to="/projects">Projects</NavLink>
        <details className="more-nav" ref={more} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false }} onKeyDown={event => { if (event.key === 'Escape') { event.currentTarget.open = false; event.currentTarget.querySelector('summary')?.focus() } }}><summary>More <ChevronDown size={12} aria-hidden="true" /></summary><div className="more-links"><NavLink to="/experiments" onClick={close}>Experiments</NavLink><NavLink to="/#about" onClick={close}>About</NavLink><NavLink to="/#education" onClick={close}>Education</NavLink><NavLink to="/#connect" onClick={close}>Connect</NavLink><button type="button" aria-pressed={magnifier} onClick={() => { setMagnifier(value => !value); close() }}>Pixel magnifier</button></div></details>
      </div>
      <CommandMenu /><span className="nav-divider" aria-hidden="true" /><ThemeToggle />
      <button className="mobile-menu-button" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpenPath(open ? null : pathname)}>{open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}</button>
    </div>
    <div id="mobile-navigation" className="mobile-nav" hidden={!open} onKeyDown={event => { if (event.key === 'Escape') { close(); document.querySelector<HTMLButtonElement>('.mobile-menu-button')?.focus() } }}>
      <NavLink to="/" end onClick={close}>Home</NavLink><NavLink to="/projects" onClick={close}>Projects</NavLink><NavLink to="/experiments" onClick={close}>Experiments</NavLink><NavLink to="/#about" onClick={close}>About</NavLink><NavLink to="/#education" onClick={close}>Education</NavLink><NavLink to="/#connect" onClick={close}>Connect</NavLink>
      <button type="button" aria-pressed={magnifier} onClick={() => { setMagnifier(value => !value); close() }}>Pixel magnifier · use a mouse</button>
    </div>
  </nav><PixelMagnifier enabled={magnifier} onClose={stopMagnifier} /></header>
}
