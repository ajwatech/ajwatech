import { clients } from '../data/siteData.js'
import { Check } from './Icons.jsx'
import WorldMap from './WorldMap.jsx'

const loop = [...clients, ...clients]

export default function TrustedBy() {
  return (
    <section className="clients section" id="clients" aria-labelledby="clients-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">OUR CLIENTS</span>
          <h2 id="clients-title">Trusted Across Borders</h2>
          <p>A few of the teams we're proud to build for.</p>
        </div>
      </div>

      <div className="client-marquee" aria-label="Our clients">
        <div className="client-track">
          {[0, 1].map((copy) => (
            <div className="client-group" key={copy} aria-hidden={copy === 1}>
              {loop.map((name, i) => (
                <article className="client-card" key={`${copy}-${name}-${i}`}>
                  <span className="client-check" aria-hidden="true"><Check size={18} /></span>
                  <h3>{name}</h3>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <WorldMap />
      </div>
    </section>
  )
}
