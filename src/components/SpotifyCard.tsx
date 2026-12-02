import { portfolio } from '../data/portfolio'
import '../styles/integrations.css'

export default function SpotifyCard() {
  if (!portfolio.integrations.musicEnabled) return null
  return <section className="music-section" aria-label="A song I like">
    <a className="music-card" href={'https://open.spotify.com/track/' + portfolio.integrations.spotifyTrack} target="_blank" rel="noopener noreferrer" aria-label="Listen to Believer by Imagine Dragons on Spotify (opens in a new tab)">
      <img className="music-cover" src="https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e025675e83f707f1d7271e5cf8a" alt="" width="64" height="64" loading="lazy" />
      <span className="music-copy"><span className="music-eyebrow"><span className="music-bars" aria-hidden="true"><i /><i /><i /></span>On repeat</span><span className="music-title">Believer</span><span className="music-artist">Imagine Dragons</span></span>
      <svg className="spotify-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="currentColor" /><path d="M5 9c4-2 10-1.5 14 1M6 12c4-1.5 8-1 12 1M7 15c3-1 6-.5 10 1" fill="none" stroke="var(--elevated)" strokeWidth="1.6" strokeLinecap="round" /></svg>
    </a>
  </section>
}
