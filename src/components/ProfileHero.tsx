import { useEffect, useState } from 'react'
import { BadgeCheck } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import DitherBackground from './DitherBackground'
import '../styles/profile.css'

export default function ProfileHero() {
  const [waving, setWaving] = useState(false)
  useEffect(() => { if (!waving) return; const timer = setTimeout(() => setWaving(false), 2800); return () => clearTimeout(timer) }, [waving])
  const { profile } = portfolio
  return <section aria-labelledby="profile-name">
    <DitherBackground />
    <div className="profile-hero">
      <button type="button" className={'profile-avatar pixel-avatar' + (waving ? ' is-waving' : '')} onClick={() => setWaving(value => !value)} aria-label="Rahul’s pixel portrait — tap to say hi">
        <div className="pixel-sprite" aria-hidden="true" /><span className="pixel-greeting" aria-hidden="true">Hi!</span>
      </button>
      <div className="profile-copy">
        <h1 id="profile-name"><span>{profile.name}</span><BadgeCheck className="profile-check" size={20} fill="currentColor" stroke="var(--page)" aria-hidden="true" /></h1>
        <p className="profile-headline">{profile.headline}</p>
        <p className="profile-status"><span aria-hidden="true" />{profile.availability}</p>
      </div>
    </div>
  </section>
}
