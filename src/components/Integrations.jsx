import { technologies } from '../data/siteData.js'
import { ArrowRight } from './Icons.jsx'

const positions = [
  { top: '4%', left: '34%' },
  { top: '10%', left: '62%' },
  { top: '27%', left: '82%' },
  { top: '48%', left: '88%' },
  { top: '70%', left: '78%' },
  { top: '84%', left: '54%' },
  { top: '78%', left: '24%' },
  { top: '58%', left: '6%' },
]

export default function Integrations({ onStartProject }) {
  return (
    <section className="integrations" id="integrations">
      <div className="container">
        <div className="section-head center" data-reveal>
          <h2 className="display-title">The USB-C for your stack</h2>
          <p className="section-lead">
            Connect AjwaTech to just about any tool you can think of. Native integrations, any API, and custom code whenever you need it.
          </p>
        </div>

        <div className="integration-cloud" data-reveal>
          <div className="cloud-rings" aria-hidden="true"><i /><i /><i /></div>
          <div className="cloud-core">
            <span className="cloud-core-mark">A</span>
            <strong>AjwaTech</strong>
            <small>One connected stack</small>
          </div>

          {technologies.map((tech, i) => (
            <span
              key={tech}
              className={`cloud-pill${i % 2 ? ' alt' : ''}`}
              style={positions[i] || {}}
            >
              {tech}
            </span>
          ))}

          <span className="cloud-count"><strong>500+</strong> integrations</span>
        </div>

        <div className="integrations-foot" data-reveal>
          <button className="btn btn-pink" onClick={() => onStartProject('Automation')}>
            START BUILDING <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  )
}
