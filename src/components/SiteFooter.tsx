import QuoteLights from './QuoteLights'
import PixelCalendar from './PixelCalendar'
import { Quote } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import DitherBackground from './DitherBackground'
import '../styles/connect.css'

export default function SiteFooter() {
  return <>
    <div className="local-stripe" aria-hidden="true" />
    <figure className="portfolio-quote">
      <QuoteLights />
      <Quote size={36} fill="currentColor" aria-hidden="true" />
      <blockquote>“If you fail, never give up because F.A.I.L. means ‘First Attempt In Learning.’”</blockquote>
      <figcaption><span aria-hidden="true" />A. P. J. Abdul Kalam<span aria-hidden="true" /></figcaption>
    </figure>
    <footer className="site-footer">
      <div><p>© {new Date().getFullYear()} {portfolio.profile.handle}</p><p>{portfolio.profile.tagline}</p></div>
      <div className="footer-extras"><PixelCalendar /><a href="#main-content" className="footer-top">Back to top <span aria-hidden="true">↑</span></a></div>
    </footer>
    <div className="footer-art" aria-hidden="true"><DitherBackground /></div>
  </>
}






