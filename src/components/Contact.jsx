import { useState } from 'react'
import { ArrowRight, Clock, Globe, Mail, Check, Sparkles } from './Icons.jsx'

const services = ['Website or web app', 'Custom CRM', 'Android app', 'Automation', 'A mix of everything']
const SALES_EMAIL = 'sales@ajwatech.in'
const GENERAL_EMAIL = 'contact@ajwatech.com'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name') || ''
    const email = data.get('email') || ''
    const service = data.get('service') || ''
    const message = data.get('message') || ''
    const subject = encodeURIComponent(`New project enquiry — ${service}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nProject details:\n${message}`,
    )
    window.location.href = `mailto:${SALES_EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section className="section contact" id="contact">
      <div className="contact-bg" aria-hidden="true">
        <span className="contact-orb contact-orb-a" />
        <span className="contact-orb contact-orb-b" />
      </div>

      <div className="container">
        <div className="contact-panel">
          <div className="contact-copy" data-reveal>
            <span className="eyebrow">Contact</span>
            <h2 className="contact-title">Tell us what<br />you&apos;re <em>building.</em></h2>
            <p className="section-note">
              A short brief is enough to start. We will come back with the right
              questions, a clear plan and a detailed quote.
            </p>

            <a href={`mailto:${SALES_EMAIL}`} className="contact-primary">
              <span className="contact-primary-head">
                <span className="contact-primary-icon"><Mail size={18} /></span>
                <span className="contact-primary-label">Sales &amp; new projects</span>
              </span>
              <span className="contact-primary-mail">
                {SALES_EMAIL}
                <ArrowRight size={20} />
              </span>
              <span className="contact-primary-sub">
                Tell us what you are building — we reply within one business day.
              </span>
            </a>

            <div className="contact-facts">
              <div className="contact-fact">
                <span className="contact-fact-icon"><Clock size={17} /></span>
                <div className="contact-fact-copy">
                  <strong>Reply time</strong>
                  <span>Within one business day</span>
                </div>
              </div>
              <div className="contact-fact">
                <span className="contact-fact-icon"><Globe size={17} /></span>
                <div className="contact-fact-copy">
                  <strong>Where we work</strong>
                  <span>India · Bahrain · Saudi Arabia</span>
                </div>
              </div>
            </div>

            <p className="contact-general">
              General enquiries?{' '}
              <a href={`mailto:${GENERAL_EMAIL}`}>{GENERAL_EMAIL}</a>
            </p>

            <div className="contact-next">
              <strong>What happens next</strong>
              <ol>
                <li><span>1</span> We read your brief and reply personally.</li>
                <li><span>2</span> A short call to align on scope and priorities.</li>
                <li><span>3</span> You receive a clear plan, timeline and quote.</li>
              </ol>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} data-reveal style={{ transitionDelay: '100ms' }}>
            <div className="form-head">
              <div>
                <strong>Start a project</strong>
                <span>No obligation · reply within 24h</span>
              </div>
              <span className="form-badge"><Sparkles size={13} /> Free quote</span>
            </div>

            <div className="form-grid">
              <label>
                <span>Your name</span>
                <input type="text" name="name" placeholder="Jane Doe" required autoComplete="name" />
              </label>
              <label>
                <span>Email address</span>
                <input type="email" name="email" placeholder="jane@company.com" required autoComplete="email" />
              </label>
            </div>

            <label>
              <span>What can we help with?</span>
              <select name="service" defaultValue={services[0]}>
                {services.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>

            <label>
              <span>Project details</span>
              <textarea
                name="message"
                rows="4"
                placeholder="A few lines about your business, what you need and any deadline..."
                required
              />
            </label>

            <button type="submit" className="btn">
              Send project brief <ArrowRight size={16} />
            </button>

            <p className={`form-note${sent ? ' is-sent' : ''}`} role="status">
              {sent
                ? <><Check size={14} /> Your email app should open with the brief ready to send.</>
                : <>Prefer email? Write to <a href={`mailto:${SALES_EMAIL}`}>{SALES_EMAIL}</a> directly.</>}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
