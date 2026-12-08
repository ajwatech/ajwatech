import { testimonials } from '../data/siteData.js'
import { Quote } from './Icons.jsx'

export default function Testimonials() {
  return (
    <section className="testimonials section" aria-label="Client testimonials">
      <div className="container">
        <div className="section-head center" data-reveal>
          <span className="eyebrow">Kind Words</span>
          <h2 className="section-title">Trusted by Growing Teams</h2>
          <span className="title-line" />
          <p className="section-lead">A few notes from founders and teams we've had the pleasure of building with.</p>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((t, i) => (
            <figure className="testimonial-card" key={t.name} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <Quote size={26} className="quote-mark" />
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <span className={`avatar tone-${t.tone}`}>{t.initials}</span>
                <span className="person">
                  <strong>{t.name}</strong>
                  <small>{t.role}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
