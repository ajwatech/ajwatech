import { useState } from 'react'
import { automationNodes } from '../data/siteData.js'
import { ArrowRight, Check, Shield, Sparkles } from './Icons.jsx'

const badges = [
  { title: 'No more manual entry', text: 'Data flows between your tools on its own, with clean records every time.' },
  { title: 'Runs 24/7', text: 'Reliable jobs that never sleep, forget a follow-up or make a typo.' },
  { title: 'Human in the loop', text: 'Approvals and alerts exactly where you want them — nothing hands-off.' },
]

export default function AutomationFlow() {
  const [active, setActive] = useState(0)
  const node = automationNodes[active]

  return (
    <section className="section automation" id="automation">
      <div className="auto-glow" aria-hidden="true" />
      <div className="auto-grid" aria-hidden="true" />

      <div className="container">
        <div className="section-head split on-dark" data-reveal>
          <div>
            <span className="eyebrow light">Automation engine</span>
            <h2>Let the repetitive<br />work run itself.</h2>
          </div>
          <p className="section-note">
            Connect your website, CRM, inbox, WhatsApp and databases into one
            self-running pipeline — built to be reliable, visible and easy to trust.
          </p>
        </div>

        <div className="auto-board" data-reveal>
          <div className="auto-tabs" role="tablist" aria-label="Automation pipeline steps">
            {automationNodes.map((n, i) => (
              <button
                key={n.id}
                role="tab"
                aria-selected={i === active}
                className={`auto-tab${i === active ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="auto-tab-icon"><n.icon size={16} /></span>
                <span className="auto-tab-label">{n.label}</span>
                <span className="auto-tab-num">0{i + 1}</span>
              </button>
            ))}
          </div>

          <div className="auto-panel">
            <div className="auto-copy">
              <span className="auto-kicker">Step 0{active + 1} / 06</span>
              <h3>{node.label}</h3>
              <p>{node.desc}</p>
              <a href="#contact" className="btn btn-light">
                Automate my workflow <ArrowRight size={16} />
              </a>
            </div>

            <div className="auto-visual" aria-hidden="true">
              <div className="auto-flow">
                {automationNodes.map((n, i) => (
                  <div
                    key={n.id}
                    className={`auto-flow-node${i === active ? ' is-active' : ''}${i < active ? ' is-done' : ''}`}
                  >
                    <span className="auto-flow-dot">
                      {i < active ? <Check size={12} /> : <n.icon size={12} />}
                    </span>
                    <span className="auto-flow-label">{n.label}</span>
                    {i < automationNodes.length - 1 && <span className="auto-flow-line"><i /></span>}
                  </div>
                ))}
              </div>

              <div className="auto-console">
                <div className="auto-console-bar">
                  <span><i /><i /><i /></span>
                  <em>live-run.log</em>
                  <b><i /> Live</b>
                </div>
                <div className="auto-console-body">
                  <p><span>12:04:08</span> Trigger received from website form</p>
                  <p><span>12:04:09</span> Contact validated &amp; enriched</p>
                  <p className="is-muted"><span>12:04:09</span> Duplicate check passed</p>
                  <p><span>12:04:10</span> Record saved to CRM</p>
                  <p><span>12:04:10</span> Team notified on Slack</p>
                  <p className="is-success"><span>12:04:11</span> Run completed in 2.4s <Check size={11} /></p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="auto-badges" data-reveal>
          {badges.map((b, i) => (
            <div className="auto-badge" key={b.title}>
              <span className="auto-badge-icon">
                {i === 0 ? <Sparkles size={16} /> : i === 1 ? <Check size={16} /> : <Shield size={16} />}
              </span>
              <div>
                <strong>{b.title}</strong>
                <span>{b.text}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
