import { openResumePreview } from './ResumePreview'
import { portfolio } from '../data/portfolio'
import '../styles/connect.css'

export const destinations = [
  { key: 'github', label: 'GitHub', icon: 'github' },
  { key: 'linkedin', label: 'LinkedIn', icon: 'linkedin' },
  { key: 'leetcode', label: 'LeetCode', icon: 'leetcode' },
  { key: 'medium', label: 'Medium', icon: 'medium' },
  { key: 'stackoverflow', label: 'Stack Overflow', icon: 'stackoverflow' },
  { key: 'codechef', label: 'CodeChef', icon: 'codechef' },
  { key: 'codeforces', label: 'Codeforces', icon: 'codeforces' },
  { key: 'email', label: 'Mail', icon: 'mail' },
] as const

export default function ConnectSection() {
  return <section id="connect" className="editorial-section" aria-labelledby="connect-heading">
    <div className="editorial-heading"><h2 id="connect-heading">Connect</h2></div>
    <div className="section-content">
      <ul className="connect-links">
        {destinations.map(({ key, label, icon }) => {
          const url = portfolio.links[key]
          const content = <><span className="connect-icon" style={{ maskImage: 'url(/icons/' + icon + '.svg)' }} aria-hidden="true" /><span>{label}</span></>
          return <li key={key}>{url ? <a className="connect-button" href={key === 'email' ? 'mailto:' + url : url} target={key === 'email' ? undefined : '_blank'} rel="noopener noreferrer">{content}</a> : <span className="connect-button connect-pending" aria-label={label + ' — coming soon'}>{content}<span className="pending-label">Soon</span></span>}</li>
        })}
        <li><button className="connect-button" type="button" onClick={openResumePreview}><span className="connect-icon" style={{ maskImage: 'url(/icons/resume.svg)' }} aria-hidden="true" />Resume</button></li>
      </ul>
      <p className="connect-note">Let’s connect. You can also download my résumé.</p>
    </div>
  </section>
}

