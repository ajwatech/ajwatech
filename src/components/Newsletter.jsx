import { useState } from 'react'
import { ArrowRight, Mail } from './Icons.jsx'

export default function Newsletter({ notify }) {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setDone(true)
    setEmail('')
    notify?.('Subscribed! Watch your inbox for automation tips.')
    window.setTimeout(() => setDone(false), 3200)
  }

  return (
    <section className="newsletter">
      <div className="container newsletter-inner" data-reveal>
        <div className="newsletter-copy">
          <span className="newsletter-icon"><Mail size={22} /></span>
          <div>
            <h3>Subscribe to our updates &amp; get advice</h3>
            <p>We share automation blueprints and web tips for growing startups.</p>
          </div>
        </div>
        <form className="newsletter-form" onSubmit={submit}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your work email"
            aria-label="Work email"
            required
          />
          <button type="submit" className={`btn btn-pink${done ? ' success' : ''}`}>
            {done ? 'Subscribed ✓' : <>Subscribe <ArrowRight size={16} /></>}
          </button>
        </form>
      </div>
    </section>
  )
}
