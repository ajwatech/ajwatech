import { services } from '../data/siteData.js'

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">WHAT WE DO</span>
          <h2>Our Services</h2>
          <p>Four focused services. Built well, delivered fast.</p>
        </div>

        <div className="card-grid services-grid">
          {services.map((service) => (
            <article className="card" key={service.id} id={service.anchor}>
              <span className="card-tag">{service.tag}</span>
              <h3>{service.title}</h3>
              <p>{service.desc.split('.')[0]}.</p>
              <a href="#contact" className="card-link">Get a quote <span aria-hidden="true">→</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
