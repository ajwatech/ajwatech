import { processSteps } from '../data/siteData.js'
import ProcessMark from './ProcessMark.jsx'
import { ArrowRight } from './Icons.jsx'

export default function Steps() {
  return (
    <section className="section process" id="process">
      <div className="process-bg" aria-hidden="true">
        <span className="process-orb process-orb-a" />
        <span className="process-orb process-orb-b" />
        <span className="process-pattern" />
      </div>

      <div className="container">
        <div className="section-head split process-head" data-reveal>
          <div>
            <span className="eyebrow">The process</span>
            <h2 className="process-title">
              Calm, clear and never<br />a <em>black box.</em>
            </h2>
          </div>
          <div className="process-head-side">
            <p className="section-note">
              Four simple stages from first conversation to launch. You always know
              what is happening, what comes next and what it will cost.
            </p>
            <span className="process-meta">
              4 clear stages · fixed quotes · no surprises
            </span>
          </div>
        </div>

        <div className="process-track">
          {processSteps.map((step, i) => (
            <article
              className="process-card"
              key={step.id}
              data-reveal
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <span className="process-beam" aria-hidden="true" />
              <div className="process-card-top">
                <span className={`process-icon tone-${step.tone}`}>
                  <ProcessMark type={step.id} size={26} />
                </span>
                <span className="process-num" aria-hidden="true">{step.number}</span>
              </div>
              <div className="process-card-copy">
                <span className="process-kicker">Step {step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="process-cta" data-reveal>
          <p>Have a project in mind? We usually reply within one business day.</p>
          <a href="#contact" className="btn btn-ghost">Book a discovery call <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}
