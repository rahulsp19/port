import { openResumePreview } from './ResumePreview'
import { destinations } from './ConnectSection'
import { useEffect, useState } from 'react'
import { Command } from 'cmdk'
import { useNavigate } from 'react-router-dom'
import { Search, Home, Folder, User, Code2, GraduationCap, Award, Mail, Paperclip } from 'lucide-react'
import { portfolio } from '../data/portfolio'

const sections = [{ name: 'About', icon: User }, { name: 'Skills', icon: Code2 }, { name: 'Education', icon: GraduationCap }, { name: 'Certifications', icon: Award }, { name: 'Connect', icon: Mail }]
export default function CommandMenu() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setOpen(value => !value) }
    }
    document.addEventListener('keydown', keydown)
    return () => document.removeEventListener('keydown', keydown)
  }, [])
  function go(path: string) { setOpen(false); navigate(path) }
  return <>
    <button type="button" className="search-trigger" aria-label="Search portfolio" onClick={() => setOpen(true)}><Search size={16} aria-hidden="true" /><span className="search-shortcut"><kbd>Ctrl</kbd><kbd>K</kbd></span></button>
    <Command.Dialog open={open} onOpenChange={setOpen} label="Search portfolio" loop>
      <div className="command-search"><Search size={18} aria-hidden="true" /><Command.Input placeholder="Type a command or search..." aria-label="Search pages and sections" /></div>
      <Command.List><Command.Empty>No results found.</Command.Empty>
        <Command.Group heading="Navigation"><Command.Item onSelect={() => go('/')}><Home size={16} aria-hidden="true" />Go Home</Command.Item><Command.Item onSelect={() => go('/projects')}><Folder size={16} aria-hidden="true" />Projects</Command.Item><Command.Item onSelect={() => go('/experiments')}><Folder size={16} aria-hidden="true" />Experiments</Command.Item>{sections.map(({ name, icon: Icon }) => <Command.Item key={name} onSelect={() => go('/#' + name.toLowerCase())}><Icon size={16} aria-hidden="true" />{name === 'Skills' ? 'Technical toolkit · Skills' : name}</Command.Item>)}</Command.Group>
        <Command.Group heading="Social & Contact">{destinations.map(({ key, label, icon }) => <Command.Item key={key} onSelect={() => { setOpen(false); if (key === 'email') window.location.href = 'mailto:' + portfolio.links[key]; else window.open(portfolio.links[key], '_blank', 'noopener,noreferrer') }}><span className="connect-icon" style={{ maskImage: 'url(/icons/' + icon + '.svg)' }} aria-hidden="true" />{label}</Command.Item>)}</Command.Group>
        <Command.Group heading="Documents"><Command.Item onSelect={() => { setOpen(false); requestAnimationFrame(openResumePreview) }}><Paperclip size={16} aria-hidden="true" />Preview résumé</Command.Item></Command.Group>
      </Command.List><div className="command-hint">↑ ↓ to navigate · Enter to select · Esc to close</div>
    </Command.Dialog>
  </>
}
