import SpotifyCard from './SpotifyCard'
import { portfolio } from '../data/portfolio'
import { GraduationCap, Award } from 'lucide-react'
import '../styles/sections.css'

const highlightedPhrases = ['Computer Science and Engineering', 'software development', 'developer tools', 'Linux automation']
function highlightAbout(text: string) {
  const pattern = new RegExp('(' + highlightedPhrases.join('|') + ')', 'g')
  return text.split(pattern).map((part, index) => highlightedPhrases.includes(part) ? <span className="about-highlight" key={index}>{part}</span> : part)
}

export default function BackgroundSections() {
  return <>
    <section id="about" className="editorial-section" aria-labelledby="about-heading">
      <div className="editorial-heading"><h2 id="about-heading">About</h2></div>
      <div className="section-content about-copy"><ul>{portfolio.profile.about.map(paragraph => <li key={paragraph}>{highlightAbout(paragraph)}</li>)}</ul></div>
      <SpotifyCard />
    </section>
    <div className="local-stripe" aria-hidden="true" />
    <section id="skills" className="editorial-section" aria-labelledby="skills-heading">
      <div className="editorial-heading"><h2 id="skills-heading">Technical toolkit</h2></div>
      <dl className="toolkit section-content">
        {Object.entries(portfolio.skills).map(([key, values]) => <div className="toolkit-row" key={key}>
          <dt>{({ languages: 'Languages', web: 'Web', tools: 'Databases & tools', foundations: 'Foundations' } as Record<string, string>)[key]}</dt>
          <dd><ul className="skill-tags">{values.map(value => <li key={value}>{value}</li>)}</ul></dd>
        </div>)}
      </dl>
    </section>
    <div className="local-stripe" aria-hidden="true" />
    <section id="education" className="editorial-section" aria-labelledby="education-heading">
      <div className="editorial-heading"><h2 id="education-heading">Education</h2></div>
      {portfolio.education.map(entry => <article className="education-entry" key={entry.institution}>
        <h3>{entry.institution}</h3>
        <div className="education-detail"><GraduationCap size={20} aria-hidden="true" /><div>
          <p className="qualification">{entry.qualification}</p>
          <p className="entry-meta">{entry.dates}</p>
          <p className="entry-meta">{entry.location} · {entry.grade}</p>
        </div></div>
      </article>)}
    </section>
    <div className="local-stripe" aria-hidden="true" />
    <section id="certifications" className="editorial-section" aria-labelledby="certifications-heading">
      <div className="editorial-heading"><h2 id="certifications-heading">Certifications</h2></div>
      <ul className="certification-list">{portfolio.certifications.map(certificate => <li key={certificate}><Award size={20} aria-hidden="true" /><span>{certificate}</span></li>)}</ul>
    </section>
  </>
}
