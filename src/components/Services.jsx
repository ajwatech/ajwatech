import { services } from '../data/siteData.js'
import ServiceVisual from './ServiceVisual.jsx'
import CapabilityMark from './CapabilityMark.jsx'
import { ArrowRight } from './Icons.jsx'

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-head split" data-reveal>
          <div>
            <span className="eyebrow">Capabilities</span>
            <h2>Everything you need,<br />under one <em>calm</em> roof.</h2>
          </div>
          <p className="section-note">
            One senior team across design, engineering and automation — so your
            product stays coherent from the first pixel to the last workflow.
          </p>
        </div>

        <div className="bento">
          {services.map((service, i) => (
            <article
              className={`bento-card bento-${service.id}`}
              key={service.id}
              id={service.anchor}
              data-reveal
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="bento-copy">
                <div className="bento-top">
                  <span className="bento-icon"><CapabilityMark type={service.id} size={22} /></span>
                  <span className="bento-index">0{i + 1}</span>
                </div>
                <span className="bento-tag">{service.tag}</span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <a href="#contact" className="link-arrow">
                  Start a project <ArrowRight size={16} />
                </a>
              </div>
              <div className="bento-art">
                <ServiceVisual type={service.art} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
