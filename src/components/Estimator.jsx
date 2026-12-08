import { useState } from 'react'
import { estimatorServices, estimatorScales } from '../data/siteData.js'
import { ArrowRight, Clock } from './Icons.jsx'

export default function Estimator({ onOpenModal }) {
  const [serviceIndex, setServiceIndex] = useState(0)
  const [scaleIndex, setScaleIndex] = useState(0)

  const service = estimatorServices[serviceIndex]
  const scale = estimatorScales[scaleIndex]
  const minPrice = Math.round(service.cost * scale.factor)
  const maxPrice = Math.round(minPrice * 1.35)
  const days = Math.round(service.days * (scale.factor === 1 ? 1 : 1.3))

  const price = `$${minPrice.toLocaleString()} – $${maxPrice.toLocaleString()}`
  const timeline = `~${days} working days`

  return (
    <section className="estimator section" id="pricing">
      <div className="container">
        <div className="section-head center" data-reveal>
          <span className="eyebrow">Transparent Pricing</span>
          <h2 className="section-title">Project Estimator</h2>
          <span className="title-line" />
          <p className="section-lead">Choose your requirements below to see an instant timeline and price bracket.</p>
        </div>

        <div className="estimator-card" data-reveal>
          <div className="estimator-options">
            <div className="option-group">
              <label className="option-label">Service Type</label>
              <div className="choice-group">
                {estimatorServices.map((item, i) => (
                  <button
                    key={item.label}
                    className={`choice${i === serviceIndex ? ' active' : ''}`}
                    onClick={() => setServiceIndex(i)}
                    aria-pressed={i === serviceIndex}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="option-group">
              <label className="option-label">Business Stage</label>
              <div className="choice-group">
                {estimatorScales.map((item, i) => (
                  <button
                    key={item.label}
                    className={`choice${i === scaleIndex ? ' active' : ''}`}
                    onClick={() => setScaleIndex(i)}
                    aria-pressed={i === scaleIndex}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="estimator-note">
              <span className="note-icon"><Clock size={16} /></span>
              <span>Estimates are indicative. Final scope is confirmed after a quick discovery call.</span>
            </div>
          </div>

          <div className="estimator-result">
            <span className="result-label">Estimated Investment</span>
            <strong className="result-price">{price}</strong>
            <span className="result-time">Delivery in {timeline}</span>
            <button
              className="btn btn-primary btn-block"
              onClick={() =>
                onOpenModal(service.label, `Estimated requirements: ${price} (${timeline})`)
              }
            >
              Request This Quote <ArrowRight size={16} />
            </button>
            <span className="result-foot">No commitment · Reply within 24 hours</span>
          </div>
        </div>
      </div>
    </section>
  )
}
