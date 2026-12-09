import { testimonials } from '../data/siteData.js'
import { Quote, Star } from './Icons.jsx'

export default function Testimonials() {
  return (
    <section className="section testimonials" aria-label="Client testimonials">
      <div className="container">
        <div className="section-head split" data-reveal>
          <div>
            <span className="eyebrow">Kind words</span>
            <h2>Trusted by growing teams.</h2>
          </div>
          <p className="section-note">
            A few notes from the founders and operators we have had the pleasure of
            building with over the years.
          </p>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((t, i) => (
            <figure
              className={`testimonial${i === 1 ? ' is-featured' : ''}`}
              key={t.name}
              data-reveal
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="testimonial-top">
                <Quote size={24} className="quote-mark" />
                <span className="testimonial-stars">
                  {[0, 1, 2, 3, 4].map((s) => <Star key={s} size={12} />)}
                </span>
              </div>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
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
