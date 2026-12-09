import { useState } from 'react'
import { plans } from '../data/siteData.js'
import { ArrowRight, Check, Sparkles } from './Icons.jsx'

export default function Plans({ onStartProject }) {
  const [annual, setAnnual] = useState(true)

  return (
    <section className="plans section" id="plans" aria-label="Care plans">
      <div className="container">
        <div className="section-head center" data-reveal>
          <span className="eyebrow">Care Plans</span>
          <h2 className="section-title">Keep everything running</h2>
          <span className="title-line" />
          <p className="section-lead">Optional monthly plans that keep your site and automations fast, secure and improving.</p>
        </div>

        <div className="billing-toggle" data-reveal>
          <button className={!annual ? 'active' : ''} onClick={() => setAnnual(false)}>Monthly</button>
          <button className={annual ? 'active' : ''} onClick={() => setAnnual(true)}>
            Annual <span className="save-pill">Save 20%</span>
          </button>
        </div>

        <div className="plans-grid">
          {plans.map((plan, i) => (
            <div
              className={`plan-card${plan.highlight ? ' featured' : ''}`}
              key={plan.name}
              data-reveal
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {plan.highlight && <span className="plan-badge"><Sparkles size={13} /> Most popular</span>}
              <h3>{plan.name}</h3>
              <p className="plan-tagline">{plan.tagline}</p>

              <div className="plan-price">
                {plan.monthly ? (
                  <>
                    <strong>${annual ? plan.annual : plan.monthly}</strong>
                    <span>/ month</span>
                  </>
                ) : (
                  <strong className="plan-custom">Custom</strong>
                )}
              </div>
              {plan.monthly && annual && <span className="plan-note">Billed annually</span>}

              <ul className="plan-features">
                {plan.features.map((f) => (
                  <li key={f}><span className="plan-check"><Check size={13} /></span>{f}</li>
                ))}
              </ul>

              <button
                className={`btn ${plan.highlight ? 'btn-primary' : 'btn-outline'} btn-block`}
                onClick={() => onStartProject(plan.name === 'Enterprise' ? 'Bundle' : 'Website', `${plan.name} care plan (${annual ? 'annual' : 'monthly'})`)}
              >
                {plan.cta} <ArrowRight size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
