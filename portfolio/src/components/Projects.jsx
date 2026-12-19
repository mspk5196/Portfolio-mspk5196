import { useEffect, useRef, useState } from 'react'
import { projects } from '../data'
import { ExternalLinkIcon } from './icons'

function ProjectCard({ project, index, instant }) {
  const ref = useRef(null)
  const [vis, setVis] = useState(instant)
  const [expanded, setExpanded] = useState(project.featured)

  useEffect(() => {
    if (instant) {
      setVis(true)
      return
    }
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVis(true)
          obs.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [instant])

  return (
    <article
      ref={ref}
      className={`project-card ${project.featured ? 'featured' : ''} ${vis ? 'visible' : ''}`}
      style={{
        transitionDelay: vis || instant ? '0ms' : `${index * 50}ms`,
      }}
    >
      <div className="proj-card-top">
        <div className="proj-badge-row">
          <span className="proj-number">0{project.id}</span>
          <span className="proj-status-badge">{project.status}</span>
        </div>
        {project.period && <span className="proj-period">{project.period}</span>}
      </div>

      <div className="proj-head">
        <div className="proj-title-row">
          <h3 className="proj-title">{project.title}</h3>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-link"
              aria-label={`Open ${project.title}`}
            >
              <ExternalLinkIcon size={15} />
            </a>
          )}
        </div>
        <p className="proj-subtitle">{project.subtitle}</p>
        
        {project.metrics && project.metrics.length > 0 && (
          <div className="proj-metrics-wrap">
            {project.metrics.map((m, i) => (
              <span key={i} className="proj-metric-chip">⚡ {m}</span>
            ))}
          </div>
        )}

        <div className="proj-tags">
          {project.tags.map((t) => (
            <span key={t} className="proj-tag">{t}</span>
          ))}
        </div>
      </div>

      {/* Bullets */}
      <ul className={`proj-bullets ${expanded ? 'expanded' : ''}`}>
        {project.bullets.map((b, i) => (
          <li key={i}>
            <span className="proj-arrow">▸</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>

      {project.bullets.length > 2 && (
        <button
          className="proj-expand-btn"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
        >
          {expanded ? 'Show Less ▴' : `Show Architecture Details (${project.bullets.length}) ▾`}
        </button>
      )}

      <div className="proj-glow-line" />
    </article>
  )
}

export default function Projects() {
  const headRef = useRef(null)
  const [headVis, setHeadVis] = useState(false)
  const [filter, setFilter] = useState('all')
  const [hasFiltered, setHasFiltered] = useState(false)

  useEffect(() => {
    const el = headRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setHeadVis(true)
      },
      { threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const applyFilter = (next) => {
    setHasFiltered(true)
    setFilter(next)
  }

  const featuredCount   = projects.filter((p) => p.featured).length
  const enterpriseCount = projects.filter((p) => ['hms-hrms', 'school-erp', 'task-app', 'academic-mgmt'].includes(p.key)).length
  const cloudCount      = projects.filter((p) => ['mspk-cloud', 'auth-service'].includes(p.key)).length
  const mobileAiCount   = projects.filter((p) => ['cctv-ai', 'dialcare'].includes(p.key)).length

  const filteredProjects = projects.filter((p) => {
    if (filter === 'all') return true
    if (filter === 'featured') return p.featured
    if (filter === 'enterprise') return ['hms-hrms', 'school-erp', 'task-app', 'academic-mgmt'].includes(p.key)
    if (filter === 'cloud') return ['mspk-cloud', 'auth-service'].includes(p.key)
    if (filter === 'mobile-ai') return ['cctv-ai', 'dialcare'].includes(p.key)
    return true
  })

  return (
    <section className="section projects-section" id="projects">
      <div className="section-container">
        <div className={`section-head ${headVis ? 'visible' : ''}`} ref={headRef}>
          <div className="section-eyebrow">
            <span className="eyebrow-line" />
            <span className="eyebrow-text">~/projects</span>
          </div>
          <h2 className="section-title">Production Systems & Projects</h2>
          <p className="section-sub">
            Independently built and deployed platforms handling production traffic, automated payments, and multi-tenant workloads.
          </p>

          <div className="proj-filters">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => applyFilter('all')}
            >
              All Systems ({projects.length})
            </button>
            <button
              className={`filter-btn ${filter === 'featured' ? 'active' : ''}`}
              onClick={() => applyFilter('featured')}
            >
              Primary Production ({featuredCount})
            </button>
            <button
              className={`filter-btn ${filter === 'enterprise' ? 'active' : ''}`}
              onClick={() => applyFilter('enterprise')}
            >
              Enterprise & ERP ({enterpriseCount})
            </button>
            <button
              className={`filter-btn ${filter === 'cloud' ? 'active' : ''}`}
              onClick={() => applyFilter('cloud')}
            >
              Cloud & Auth ({cloudCount})
            </button>
            <button
              className={`filter-btn ${filter === 'mobile-ai' ? 'active' : ''}`}
              onClick={() => applyFilter('mobile-ai')}
            >
              AI & Mobile ({mobileAiCount})
            </button>
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} instant={hasFiltered} />
          ))}
        </div>
      </div>
    </section>
  )
}
