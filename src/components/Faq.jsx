import { useState } from 'react'
import { faqs } from '../data/siteData.js'
import { ArrowRight, Plus, Minus } from './Icons.jsx'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="section faq" id="faq">
      <div className="container faq-inner">
        <div className="faq-intro" data-reveal>
          <span className="eyebrow">Good to know</span>
          <h2>Frequently<br />asked.</h2>
          <p className="section-note">
            Everything you might want to ask before we begin — answered plainly.
            Still curious? We are one message away.
          </p>
          <a href="#contact" className="faq-cta">
            <span className="faq-cta-icon"><ArrowRight size={16} /></span>
            <span><strong>Still have a question?</strong><small>Send us a short note</small></span>
          </a>
        </div>

        <div className="faq-list" data-reveal>
          {faqs.map((item, i) => {
            const isOpen = i === open
            return (
              <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.q}>
                <button
                  className="faq-q"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-index">0{i + 1}</span>
                  <span className="faq-text">{item.q}</span>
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
