import ResumePreview from './components/ResumePreview'
import GithubActivity from './components/GithubActivity'
import { useEffect, useRef } from 'react'
import ConnectSection from './components/ConnectSection'
import SiteFooter from './components/SiteFooter'
import ProfileHero from './components/ProfileHero'
import BackgroundSections from './components/BackgroundSections'
import ProjectsPage from './pages/ProjectsPage'
import ExperimentsPage from './pages/ExperimentsPage'
import { BrowserRouter, Route, Routes, Link, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'

export default function App() {
  return (
    <BrowserRouter>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <RouteScroll />
      <Navbar />
      <ResumePreview />
      <TopStripe />
      <div className="page-column grid-marker">
      <Routes>
        <Route path="/" element={<FoundationPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/experiments" element={<ExperimentsPage />} />
        <Route path="*" element={<main id="main-content" tabIndex={-1} className="px-6 py-16"><h1 className="text-3xl">Page not found</h1><Link to="/" className="mt-6 inline-block underline">Return home</Link></main>} />
      </Routes>
      <SiteFooter />
      </div>
      <div className="stripe-band" aria-hidden="true"><div className="page-column" /></div>
    </BrowserRouter>
  )
}

function FoundationPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <ProfileHero />
      <div className="local-stripe" aria-hidden="true" />
      <BackgroundSections />
      <div className="local-stripe" aria-hidden="true" />
      <ConnectSection />
      <div className="local-stripe" aria-hidden="true" />
      <GithubActivity />
    </main>
  )
}


function RouteScroll() {
  const { pathname, hash } = useLocation()
  const previous = useRef(pathname + hash)
  useEffect(() => {
    const moved = previous.current !== pathname + hash
    previous.current = pathname + hash
    document.title = pathname === '/projects' ? 'Projects · Rahul Pagidimarri' : pathname === '/experiments' ? 'Experiments · Rahul Pagidimarri' : pathname === '/' ? 'Rahul Pagidimarri · Developer Portfolio' : 'Page not found · Rahul Pagidimarri'
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(hash ? hash.slice(1) : 'main-content')
      if (hash) { target?.setAttribute('tabindex', '-1'); target?.scrollIntoView() } else window.scrollTo(0, 0)
      if (moved) target?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])
  return null
}


function TopStripe() {
  const { pathname } = useLocation()
  return pathname === '/' ? null : <div className="stripe-band" aria-hidden="true"><div className="page-column" /></div>
}
