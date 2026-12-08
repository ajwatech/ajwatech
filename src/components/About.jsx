import { Check } from './Icons.jsx'
import WorkspaceScene from './WorkspaceScene.jsx'

const points = [
  'Senior builders only — no hand-offs, no outsourcing',
  'Calm, transparent process with weekly updates',
  'You own everything: code, accounts and data',
]

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container about-grid">
        <div className="about-visual" data-reveal>
          <WorkspaceScene />
        </div>
        <div className="about-copy" data-reveal>
          <span className="eyebrow">The Studio</span>
          <h2 className="section-title">A calm studio, building quietly powerful things.</h2>
          <p className="section-lead">
            AjwaTech is a small, senior team obsessed with the details that make digital products feel effortless.
            We pair thoughtful design with reliable engineering — so your business runs smoother every day.
          </p>
          <ul className="about-points">
            {points.map((p) => (
              <li key={p}><span className="plan-check"><Check size={13} /></span>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
