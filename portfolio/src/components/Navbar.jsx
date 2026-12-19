import { useState, useEffect } from 'react'
import profileImg from '../assets/MSPK_APPS_LOGO.png'
import resumePdf from '../assets/PRANESH KARTHI M S.pdf'
import { meta } from '../data'
import { GithubIcon, LinkedinIcon, DownloadIcon } from './icons'

const NAV_SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'contact', label: 'Contact' },
]

const SunIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
)

const MoonIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
)

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
  const close = () => setOpen(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  /* ── Scroll-spy for active navigation link ── */
  useEffect(() => {
    const elements = NAV_SECTIONS
      .map((s) => document.getElementById(s.id))
      .filter(Boolean)
    if (!elements.length) return

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    )
    elements.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="navbar-inner">
        {/* Brand */}
        <a href="#hero" className="navbar-brand" onClick={close}>
          <div className="navbar-logo-wrap">
            <img src={profileImg} alt={meta.name} className="navbar-logo-img" />
          </div>
          <span className="navbar-name">{meta.name.split(' ').slice(0, 2).join(' ')}</span>
        </a>

        {/* Desktop links */}
        <div className="navbar-links">
          {NAV_SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`nav-link${activeId === s.id ? ' active' : ''}`}
              aria-current={activeId === s.id ? 'true' : undefined}
            >
              {s.label}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="navbar-actions">
          <div className="nav-socials">
            <a href={meta.github} target="_blank" rel="noopener noreferrer" className="nav-social-btn" aria-label="GitHub">
              <GithubIcon size={16} />
            </a>
            <a href={meta.linkedin} target="_blank" rel="noopener noreferrer" className="nav-social-btn" aria-label="LinkedIn">
              <LinkedinIcon size={16} />
            </a>
          </div>
          <a
            href={resumePdf}
            download="PRANESH_KARTHI_M_S_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume-btn"
            title="Download Resume"
          >
            <DownloadIcon size={14} />
            <span>Resume</span>
          </a>
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            className={`hamburger ${open ? 'open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={open}
          >
            <span/><span/><span/>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {NAV_SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`mobile-link${activeId === s.id ? ' active' : ''}`}
            onClick={close}
          >
            {s.id === 'terminal' ? 'Interactive Terminal' : s.label}
          </a>
        ))}
        <a
          href={resumePdf}
          download="PRANESH_KARTHI_M_S_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-link resume-mobile"
          onClick={close}
        >
          📄 Download Resume (PDF)
        </a>
        <a href={`mailto:${meta.email}`} className="mobile-cta" onClick={close}>Get in Touch →</a>
      </div>
    </nav>
  )
}
