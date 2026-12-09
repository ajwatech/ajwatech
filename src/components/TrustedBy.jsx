import { clients, workProjects } from '../data/siteData.js'
import WorldMap from './WorldMap.jsx'

const logos = [
  ...clients,
  ...workProjects.slice(0, 5).map((p) => p.title),
]

const loop = [...logos, ...logos]

export default function TrustedBy() {
  return (
    <section className="trusted" id="clients" aria-labelledby="trusted-title">
      <div className="container">
        <p className="trusted-label" id="trusted-title">
          Trusted by ambitious teams in India, Bahrain &amp; Saudi Arabia
        </p>
      </div>

      <div className="logo-marquee" aria-hidden="true">
        <div className="logo-track">
          {[0, 1].map((copy) => (
            <div className="logo-group" key={copy}>
              {loop.map((name, i) => (
                <span className="logo-item" key={`${copy}-${name}-${i}`}>
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="global-strip" data-reveal>
          <div className="global-copy">
            <span className="eyebrow">Global reach</span>
            <h2>Built in India.<br />Trusted across borders.</h2>
            <p>
              A remote-first studio working with founders and teams across South Asia
              and the Gulf — same senior people, same calm process, wherever you are.
            </p>
            <div className="global-tags">
              <span>India</span>
              <span>Bahrain</span>
              <span>Saudi Arabia</span>
            </div>
          </div>
          <div className="global-map">
            <WorldMap />
          </div>
        </div>
      </div>
    </section>
  )
}
