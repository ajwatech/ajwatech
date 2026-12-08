import { technologies } from '../data/siteData.js'

export default function TrustedBar() {
  return (
    <section className="trusted" id="tech">
      <div className="container trusted-inner" data-reveal>
        <span className="trusted-title">Core technologies we specialize in</span>
        <div className="tech-list">
          {technologies.map((tech) => (
            <span className="tech-pill" key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
