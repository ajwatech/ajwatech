import { ArrowRight, Sparkles } from './Icons.jsx'

export default function CtaBanner() {
  return (
    <section className="cta-wrap">
      <div className="container">
        <div className="cta-panel" data-reveal>
          <span className="cta-orb cta-orb-a" aria-hidden="true" />
          <span className="cta-orb cta-orb-b" aria-hidden="true" />
          <span className="cta-grid" aria-hidden="true" />

          <span className="cta-kicker"><Sparkles size={14} /> Let&apos;s build something great</span>
          <h2>Have an idea?<br />Let&apos;s make it feel effortless.</h2>
          <p>
            Tell us what you are building and we will reply within one business day
            with a clear plan, timeline and detailed quote.
          </p>
          <div className="cta-actions">
            <a href="#contact" className="btn btn-light">Start a project <ArrowRight size={16} /></a>
            <a href="mailto:contact@ajwatech.com" className="btn btn-ghost on-dark">Email us directly</a>
          </div>
          <div className="cta-note">
            <span>No obligation</span>
            <span>Reply within 24 hours</span>
            <span>You own everything</span>
          </div>
        </div>
      </div>
    </section>
  )
}
