import { useState } from 'react'
import { faqs } from '../data/siteData.js'
import { Plus, Minus } from './Icons.jsx'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="faq section" id="faq">
      <div className="container faq-inner">
        <div className="faq-intro" data-reveal>
          <span className="eyebrow">Good to know</span>
          <h2 className="section-title">Frequently asked</h2>
          <p className="section-lead">Everything you might want to ask before we begin — answered plainly.</p>
          <div className="faq-cta-card">
            <strong>Still curious?</strong>
            <p>Send us a brief with the project builder and we'll reply within 24 hours.</p>
          </div>
        </div>

        <div className="faq-list" data-reveal>
          {faqs.map((item, i) => {
            const isOpen = i === open
            return (
              <div className={`faq-item${isOpen ? ' open' : ''}`} key={item.q}>
                <button className="faq-q" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                  <span>{item.q}</span>
                  <span className="faq-toggle">{isOpen ? <Minus size={16} /> : <Plus size={16} />}</span>
                </button>
                <div className="faq-a" style={{ maxHeight: isOpen ? 260 : 0 }}>
                  <p>{item.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
