import { useState, useEffect } from 'react'
import './App.css'
import Navbar              from './components/Navbar'
import Hero                from './components/Hero'
import StatsBar            from './components/StatsBar'
import SkillsTicker        from './components/SkillsTicker'
import Skills              from './components/Skills'
import Projects            from './components/Projects'
import Education           from './components/Education'
import InteractiveTerminal from './components/InteractiveTerminal'
import Contact             from './components/Contact'
import Footer              from './components/Footer'

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e) => {
      if (!localStorage.getItem('theme')) {
        setTheme(e.matches ? 'dark' : 'light')
      }
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggleTheme = () => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark'
      localStorage.setItem('theme', next)
      return next
    })
  }

  return (
    <div id="portfolio">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero theme={theme} />
      <StatsBar />
      <SkillsTicker />
      <Skills />
      <Projects />
      <Education />
      <InteractiveTerminal />
      <Contact />
      <Footer />
    </div>
  )
}
