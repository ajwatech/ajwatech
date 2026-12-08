import { processSteps } from '../data/siteData.js'

export default function Steps() {
  return (
    <section className="steps section" id="how-it-works">
      <div className="container">
        <div className="section-head center" data-reveal>
          <span className="eyebrow">Our Process</span>
          <h2 className="section-title">How It Works</h2>
          <span className="title-line" />
          <p className="section-lead">A simple, transparent path from your first idea to a live product.</p>
        </div>

        <div className="process-flow">
          {processSteps.map((step, i) => (
            <div className="process-group" key={step.title} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="process-step">
                <div className={`process-icon tone-${step.tone}`}>
                  <step.icon size={23} />
                </div>
                <div className="process-info">
                  <span className="step-number">Step {step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
              {i < processSteps.length - 1 && <div className="process-connector" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
