import { useState } from 'react'
import { ArrowUpRight, Code2, Database, GitBranch, HardDrive, Map, Shuffle, Terminal } from 'lucide-react'
import { projects, type Project } from '../data/portfolio'
import '../styles/projects.css'

const categories = ['All', 'Web', 'Developer tools', 'Systems', 'Concepts'] as const
const technologies = [...new Set(projects.flatMap(project => project.technologies.map(tech => tech.replace(' (proposed)', ''))))].sort()
const visuals = {
  citysketch: { icon: Map, title: 'CANVAS / GEO-PINS / EXPORT', lines: ['DRAW  →  ANNOTATE', 'SNAP  →  SHARE'] },
  'gitsolve-cli': { icon: GitBranch, title: 'GIT / WORKFLOW AUTOMATION', lines: ['BRANCH  →  RESOLVE', 'CLI  →  AUTOMATE'] },
  minidb: { icon: Database, title: 'C++ / DATABASE ENGINE', lines: ['QUERY  →  INDEX', 'STORE  →  RETRIEVE'] },
  'linux-automation': { icon: Terminal, title: 'BASH / SYSTEM AUTOMATION', lines: ['USERS  →  PERMISSIONS', 'MONITOR  →  RECOVER'] },
  fileup: { icon: HardDrive, title: 'CONCEPT / ENCRYPTED STORAGE', lines: ['ENCRYPT  →  UPLOAD', 'DOWNLOAD  →  DECRYPT'] },
  'gitsolve-ai': { icon: Code2, title: 'CONCEPT / AI DEVELOPMENT', lines: ['ISSUE  →  ANALYSIS', 'PATCH  →  REVIEW'] },
  'trash-time': { icon: Shuffle, title: 'CONCEPT / ACTIVITY DISCOVERY', lines: ['TIME  →  CATEGORY', 'DISCOVER  →  DO'] },
}

function ProjectEntry({ project }: { project: Project }) {
  const visual = visuals[project.id as keyof typeof visuals]
  const Icon = visual.icon
  return <article className="project-card">
    <div className="project-visual" aria-hidden="true">
      <span className="visual-label">{visual.title}</span>
      <Icon size={42} strokeWidth={1} />
      <div className="visual-flow">{visual.lines.map(line => <span key={line}>{line}</span>)}</div>
    </div>
    <div className="project-title"><h2>{project.name}</h2><span className="project-status">{project.status === 'Concept' ? 'Concept' : 'From résumé'}</span></div>
    <p className="project-description">{project.description}</p>
    <ul className="project-tags" aria-label={`${project.name} technologies`}>{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
    <details className="project-details"><summary>Project details</summary>
      <dl><div><dt>Category</dt><dd>{project.category}</dd></div><div><dt>Stage</dt><dd>{project.status === 'Concept' ? 'Initial concept; implementation to be confirmed.' : 'Listed in the résumé; repository and demo to be added.'}</dd></div><div><dt>Stack</dt><dd>{project.technologies.length ? project.technologies.join(', ') : 'Technology choices pending.'}</dd></div></dl>
    </details>
    {(project.repositoryUrl || project.demoUrl) && <div className="project-links">
      {project.repositoryUrl && <a href={project.repositoryUrl} target="_blank" rel="noreferrer">Repository <ArrowUpRight size={14} aria-hidden="true" /></a>}
      {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14} aria-hidden="true" /></a>}
    </div>}
  </article>
}

export default function ProjectsPage() {
  const [category, setCategory] = useState<(typeof categories)[number]>('All')
  const [technology, setTechnology] = useState('All')
  const filtered = projects.filter(project => (category === 'All' || (category === 'Concepts' ? project.status === 'Concept' : project.category === category)) && (technology === 'All' || project.technologies.some(tech => tech.replace(' (proposed)', '') === technology)))
  return <main id="main-content" tabIndex={-1}>
    <div className="projects-heading"><h1>Projects</h1></div>
    <div className="projects-introduction"><p>A collection of web applications, developer tools, systems projects, and concepts I’m exploring.</p></div>
    <div className="project-filters">
      <div className="category-filters" aria-label="Filter by project category">{categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <label className="technology-filter">Technology<select value={technology} onChange={event => setTechnology(event.target.value)}><option value="All">All technologies</option>{technologies.map(tech => <option key={tech}>{tech}</option>)}</select></label>
    </div>
    <p className="project-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'} · Concept stacks are proposed.</p>
    {filtered.length ? <div className="project-grid">{filtered.map(project => <ProjectEntry key={project.id} project={project} />)}</div> : <div className="project-empty"><p>No projects match these filters.</p><button type="button" onClick={() => { setCategory('All'); setTechnology('All') }}>Reset filters</button></div>}
  </main>
}
