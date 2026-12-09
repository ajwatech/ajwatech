import { useEffect, useState } from 'react'
import { Check, Close, Sparkles } from './Icons.jsx'

const serviceOptions = [
  { value: 'Website', label: 'Modern Website' },
  { value: 'Automation', label: 'Business Automation' },
  { value: 'Both', label: 'Website + Automation Bundle' },
  { value: 'Cloud', label: 'Google Workspace & Cloud' },
]

export default function InquiryModal({ open, onClose, initialService, initialNote }) {
  const [form, setForm] = useState({ name: '', email: '', service: 'Website', notes: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!open) return
    let service = 'Website'
    if (initialService) {
      const s = initialService.toLowerCase()
      if (s.includes('automation')) service = 'Automation'
      else if (s.includes('bundle') || s.includes('web app') || s.includes('website')) service = s.includes('bundle') ? 'Both' : 'Website'
      else if (s.includes('cloud') || s.includes('demo')) service = 'Cloud'
    }
    setForm({ name: '', email: '', service, notes: initialNote || '' })
    setSent(false)
    setSending(false)
  }, [open, initialService, initialNote])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && open) onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    setSending(true)
    window.setTimeout(() => {
      setSending(false)
      setSent(true)
      window.setTimeout(() => {
        onClose()
      }, 1800)
    }, 600)
  }

  return (
    <div
      className={`modal-backdrop${open ? ' open' : ''}`}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}
      role="dialog"
      aria-modal="true"
      aria-label="Start your project"
      aria-hidden={!open}
    >
      <div className="modal-card">
        <button className="modal-close" onClick={onClose} aria-label="Close dialog"><Close size={20} /></button>

        {!sent ? (
          <>
            <span className="modal-kicker"><Sparkles size={15} /> New Project Inquiry</span>
            <h3 className="modal-heading">Start your project with AjwaTech</h3>
            <p className="modal-desc">Fill out this quick form and we'll reply with a detailed proposal within 24 hours.</p>

            <form className="modal-form" onSubmit={submit}>
              <div className="field">
                <label htmlFor="inq-name">Your Name</label>
                <input id="inq-name" value={form.name} onChange={update('name')} placeholder="John Doe" required />
              </div>
              <div className="field">
                <label htmlFor="inq-email">Work Email</label>
                <input id="inq-email" type="email" value={form.email} onChange={update('email')} placeholder="john@company.com" required />
              </div>
              <div className="field">
                <label htmlFor="inq-service">What do you need?</label>
                <select id="inq-service" value={form.service} onChange={update('service')}>
                  {serviceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="inq-notes">Brief Project Notes</label>
                <textarea id="inq-notes" rows="3" value={form.notes} onChange={update('notes')} placeholder="Tell us what you want to achieve..." />
              </div>
              <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
                {sending ? 'Sending…' : 'Send Inquiry'}
              </button>
            </form>
          </>
        ) : (
          <div className="modal-success">
            <span className="success-check"><Check size={30} /></span>
            <h3>Thank you!</h3>
            <p>We received your message and will reach out shortly.</p>
          </div>
        )}
      </div>
    </div>
  )
}
