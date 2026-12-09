import HeroNodes from './HeroNodes.jsx'
import { ArrowRight } from './Icons.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-aura" aria-hidden="true" />
      <HeroNodes />

      <div className="container hero-inner">
        <a href="#contact" className="hero-badge" data-reveal>
          Now booking select projects for 2026
          <ArrowRight size={14} />
        </a>

        <h1 data-reveal style={{ transitionDelay: '70ms' }}>
          Software that feels
          <span className="grad"> effortless.</span>
        </h1>

        <p className="hero-lead" data-reveal style={{ transitionDelay: '140ms' }}>
          We design and engineer premium websites, custom CRM systems, Android apps
          and automations — thoughtfully built, quietly powerful, and made to last.
        </p>

        <div className="hero-actions" data-reveal style={{ transitionDelay: '210ms' }}>
          <a href="#contact" className="btn">Start a project <ArrowRight size={16} /></a>
          <a href="#services" className="btn btn-ghost">Explore our services</a>
        </div>

        <div className="hero-proof" data-reveal style={{ transitionDelay: '280ms' }}>
          <p><strong>50+ projects</strong> delivered for teams across 3 countries</p>
        </div>
      </div>
    </section>
  )
}
