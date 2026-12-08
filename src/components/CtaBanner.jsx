import { ArrowRight, Sparkles } from './Icons.jsx'

export default function CtaBanner({ onOpenModal }) {
  return (
    <section className="cta-wrap">
      <div className="container">
        <div className="cta-panel" data-reveal>
          <div className="cta-orb cta-orb-a" />
          <div className="cta-orb cta-orb-b" />
          <div className="cta-copy">
            <span className="cta-kicker"><Sparkles size={15} /> Let's build something great</span>
            <h2>Start your next project with us.</h2>
            <p>Tell us what you need and get a detailed quote within 24 hours.</p>
          </div>
          <button className="btn btn-white btn-lg" onClick={() => onOpenModal()}>
            Contact Us <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  )
}
