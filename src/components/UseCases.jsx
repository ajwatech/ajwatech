import { useState } from 'react'
import { workProjects } from '../data/siteData.js'
import { ArrowRight } from './Icons.jsx'

const cases = [
  { ...workProjects[0], tab: 'BLOOM, STUDIO', headline: 'How Bloom built a site that converts' },
  { ...workProjects[1], tab: 'NEXA, OPERATIONS', headline: 'How Nexa automated the whole pipeline' },
  { ...workProjects[2], tab: 'NORTHLANE, SALES', headline: 'How Northlane cut onboarding to minutes' },
  { ...workProjects[4], tab: 'CEDAR, HEALTH', headline: 'How Cedar made booking effortless' },
]

export default function UseCases({ onStartProject }) {
  const [active, setActive] = useState(0)
  const item = cases[active]

  return (
    <section className="use-cases" id="use-cases">
      <div className="container">
        <div className="use-case-card" data-reveal>
          <div className="use-case-tabs" role="tablist" aria-label="Customer stories">
            {cases.map((c, i) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={i === active}
                className={`use-case-tab${i === active ? ' active' : ''}`}
                onClick={() => setActive(i)}
              >
                {c.tab}
              </button>
            ))}
          </div>

          <div className="use-case-body">
            <div className="use-case-copy">
              <span className="use-case-label">CASE STUDY · {item.category.toUpperCase()}</span>
              <h2>{item.headline}</h2>
              <p>{item.summary}</p>
              <button className="text-link" onClick={() => onStartProject(item.category)}>
                SEE HOW THEY DID IT <ArrowRight size={15} />
              </button>
            </div>

            <div className="use-case-visual">
              <div className="uc-window">
                <div className="uc-window-bar"><i /><i /><i /></div>
                <div className="uc-window-body">
                  <div className="uc-side" />
                  <div className="uc-panels">
                    <div className="uc-panel uc-panel-a">
                      <span className="uc-panel-dot" />
                      <div className="uc-lines"><i /><i /><i /></div>
                    </div>
                    <div className="uc-panel uc-panel-b">
                      <span className="uc-panel-dot" />
                      <div className="uc-bars"><i /><i /><i /><i /></div>
                    </div>
                  </div>
                </div>
              </div>
              <span className="uc-chip">{item.metrics[0].value}<small>{item.metrics[0].label}</small></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
