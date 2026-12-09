import { useState } from 'react'
import { automationNodes } from '../data/siteData.js'
import { ArrowRight, Sparkles } from './Icons.jsx'

export default function AutomationFlow({ onStartProject }) {
  const [active, setActive] = useState(0)
  const node = automationNodes[active]

  return (
    <section className="flow section" id="automations">
      <div className="container">
        <div className="section-head center" data-reveal>
          <span className="eyebrow">Automation Engine</span>
          <h2 className="section-title">Watch work flow by itself</h2>
          <span className="title-line" />
          <p className="section-lead">Tap any step to see how an idea becomes a fully automated, self-running pipeline.</p>
        </div>

        <div className="flow-board" data-reveal>
          <div className="flow-track">
            {automationNodes.map((n, i) => (
              <div className="flow-item" key={n.id}>
                <button
                  className={`flow-node${i === active ? ' active' : ''}`}
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                >
                  <span className={`flow-node-icon tone-${n.tone}`}><n.icon size={20} /></span>
                  <span className="flow-node-label">{n.label}</span>
                </button>
                {i < automationNodes.length - 1 && (
                  <span className="flow-link">
                    <span className="flow-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="flow-detail">
            <div className="flow-detail-main">
              <span className={`flow-detail-icon tone-${node.tone}`}><node.icon size={22} /></span>
              <div>
                <h3>{node.label}</h3>
                <p>{node.desc}</p>
              </div>
            </div>
            <button className="btn btn-primary" onClick={() => onStartProject('Automation')}>
              Automate my workflow <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="flow-badges" data-reveal>
          {[
            { k: 'No more manual entry', v: 'Data flows between your tools on its own.' },
            { k: 'Runs 24/7', v: 'Reliable jobs that never sleep or forget.' },
            { k: 'Human in the loop', v: 'Approvals and alerts exactly where you want them.' },
          ].map((b) => (
            <div className="flow-badge" key={b.k}>
              <span className="flow-badge-icon"><Sparkles size={15} /></span>
              <div><strong>{b.k}</strong><span>{b.v}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
