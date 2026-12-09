import { useEffect, useMemo, useState } from 'react'
import { workProjects, workFilters } from '../data/siteData.js'
import { ArrowRight, Close } from './Icons.jsx'

function WorkArt({ project }) {
  return (
    <div className={`work-art art-${project.id}`}>
      <div className="work-art-grid" aria-hidden="true" />
      <span className="work-art-cat">{project.category}</span>
      <span className="work-art-mono" aria-hidden="true">{project.title.charAt(0)}</span>
      <div className="work-mock" aria-hidden="true">
        <div className="work-mock-bar"><i /><i /><i /><span /></div>
        <div className="work-mock-body">
          <span className="work-mock-kicker" />
          <span className="work-mock-title" />
          <span className="work-mock-line w58" />
          <span className="work-mock-line w40" />
          <div className="work-mock-tiles"><span /><span /><span /></div>
        </div>
      </div>
    </div>
  )
}

export default function Work() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(
    () => (filter === 'All' ? workProjects : workProjects.filter((p) => p.category === filter)),
    [filter],
  )

  useEffect(() => {
    if (!selected) return
    const onKey = (e) => { if (e.key === 'Escape') setSelected(null) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selected])

  return (
    <section className="section work" id="work">
      <div className="container">
        <div className="section-head split" data-reveal>
          <div>
            <span className="eyebrow">Selected work</span>
            <h2>Quietly ambitious<br />products, shipped.</h2>
          </div>
          <p className="section-note">
            A few recent builds — each one designed around the business behind it,
            then engineered to feel fast and effortless.
          </p>
        </div>

        <div className="work-filters" role="tablist" aria-label="Filter projects" data-reveal>
          {workFilters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              className={`work-filter${filter === f ? ' is-active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="work-grid">
          {filtered.map((project, i) => (
            <article
              className="work-card"
              key={`${filter}-${project.id}`}
              data-reveal
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <WorkArt project={project} />
              <div className="work-info">
                <div className="work-meta">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="work-summary">{project.summary}</p>
                <ul className="work-metrics">
                  {project.metrics.slice(0, 3).map((m) => (
                    <li key={m.label}><strong>{m.value}</strong><span>{m.label}</span></li>
                  ))}
                </ul>
                <span className="work-open">View case study <ArrowRight size={15} /></span>
              </div>
              <button
                className="work-hit"
                onClick={() => setSelected(project)}
                aria-label={`Open ${project.title} case study`}
              />
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="case-title" onClick={() => setSelected(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close case study">
              <Close size={18} />
            </button>
            <WorkArt project={selected} />
            <div className="modal-body">
              <div className="work-meta"><span>{selected.category}</span><span>{selected.year}</span></div>
              <h3 id="case-title">{selected.title}</h3>
              <p>{selected.detail}</p>
              <ul className="work-metrics modal-metrics">
                {selected.metrics.map((m) => (
                  <li key={m.label}><strong>{m.value}</strong><span>{m.label}</span></li>
                ))}
              </ul>
              <div className="modal-tags">
                {selected.tags.map((t) => <span key={t}>{t}</span>)}
              </div>
              <a href="#contact" className="btn" onClick={() => setSelected(null)}>
                Build something like this <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
