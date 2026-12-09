import { useEffect, useState } from 'react'
import { Check, Close, ArrowRight, ChevronLeft, Sparkles } from './Icons.jsx'

const serviceOptions = ['Website', 'Web App', 'CRM', 'Android App', 'Automation', 'Bundle']
const budgets = ['Under $1k', '$1k – $3k', '$3k – $7k', '$7k+']
const timelines = ['ASAP', '2–4 weeks', '1–2 months', 'Flexible']
const stages = ['Idea / MVP', 'Growing business', 'Established brand']

const steps = ['What you need', 'Project details', 'Your details']

export default function ProjectWizard({ open, onClose, initialService, initialNote, onComplete }) {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    services: [], note: '', budget: '', timeline: '', stage: '',
    name: '', email: '', company: '',
  })

  useEffect(() => {
    if (!open) return
    setStep(0); setDone(false); setError('')
    setForm({
      services: initialService ? [initialService] : [],
      note: initialNote || '',
      budget: '', timeline: '', stage: '',
      name: '', email: '', company: '',
    })
  }, [open, initialService, initialNote])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && open) onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, onClose])

  const toggleService = (s) =>
    setForm((f) => ({
      ...f,
      services: f.services.includes(s) ? f.services.filter((x) => x !== s) : [...f.services, s],
    }))

  const next = () => {
    if (step === 0 && form.services.length === 0) { setError('Please choose at least one option.'); return }
    setError('')
    setStep((s) => Math.min(2, s + 1))
  }
  const back = () => { setError(''); setStep((s) => Math.max(0, s - 1)) }

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) { setError('Please add your name and email.'); return }
    setError('')
    setDone(true)
    window.setTimeout(() => {
      onComplete?.(form)
      onClose()
    }, 1700)
  }

  const progress = done ? 100 : ((step + 1) / steps.length) * 100

  return (
    <div
      className={`wizard-backdrop${open ? ' open' : ''}`}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}
      role="dialog"
      aria-modal="true"
      aria-label="Project builder"
      aria-hidden={!open}
    >
      <div className="wizard-card">
        <button className="modal-close" onClick={onClose} aria-label="Close"><Close size={20} /></button>

        {!done ? (
          <>
            <div className="wizard-head">
              <span className="modal-kicker"><Sparkles size={15} /> Project builder</span>
              <span className="wizard-count">Step {step + 1} of {steps.length}</span>
            </div>
            <h3 className="wizard-title">{steps[step]}</h3>
            <div className="wizard-progress"><span style={{ width: `${progress}%` }} /></div>

            <div className="wizard-body">
              {step === 0 && (
                <>
                  <p className="wizard-hint">Pick everything that applies — you can combine services.</p>
                  <div className="chip-grid">
                    {serviceOptions.map((s) => (
                      <button
                        type="button"
                        key={s}
                        className={`chip${form.services.includes(s) ? ' active' : ''}`}
                        onClick={() => toggleService(s)}
                        aria-pressed={form.services.includes(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <label className="field">
                    <span>Anything specific? (optional)</span>
                    <textarea rows="3" value={form.note} onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))} placeholder="Tell us briefly what you want to achieve…" />
                  </label>
                </>
              )}

              {step === 1 && (
                <>
                  <div className="field-block">
                    <span className="field-label">Budget range</span>
                    <div className="chip-grid">
                      {budgets.map((b) => (
                        <button type="button" key={b} className={`chip${form.budget === b ? ' active' : ''}`} onClick={() => setForm((f) => ({ ...f, budget: b }))}>{b}</button>
                      ))}
                    </div>
                  </div>
                  <div className="field-block">
                    <span className="field-label">Timeline</span>
                    <div className="chip-grid">
                      {timelines.map((t) => (
                        <button type="button" key={t} className={`chip${form.timeline === t ? ' active' : ''}`} onClick={() => setForm((f) => ({ ...f, timeline: t }))}>{t}</button>
                      ))}
                    </div>
                  </div>
                  <div className="field-block">
                    <span className="field-label">Business stage</span>
                    <div className="chip-grid">
                      {stages.map((s) => (
                        <button type="button" key={s} className={`chip${form.stage === s ? ' active' : ''}`} onClick={() => setForm((f) => ({ ...f, stage: s }))}>{s}</button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {step === 2 && (
                <form id="wizard-form" className="wizard-form" onSubmit={submit}>
                  <label className="field"><span>Your name</span><input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Jane Doe" required /></label>
                  <label className="field"><span>Work email</span><input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="jane@company.com" required /></label>
                  <label className="field"><span>Company (optional)</span><input value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} placeholder="Company name" /></label>
                  <div className="wizard-summary">
                    {form.services.map((s) => <span className="mini-tag" key={s}>{s}</span>)}
                    {form.budget && <span className="mini-tag">{form.budget}</span>}
                    {form.timeline && <span className="mini-tag">{form.timeline}</span>}
                  </div>
                </form>
              )}
            </div>

            {error && <p className="wizard-error">{error}</p>}

            <div className="wizard-actions">
              {step > 0 ? (
                <button type="button" className="btn btn-ghost" onClick={back}><ChevronLeft size={16} /> Back</button>
              ) : <span />}
              {step < 2 ? (
                <button type="button" className="btn btn-primary" onClick={next}>Continue <ArrowRight size={16} /></button>
              ) : (
                <button type="submit" form="wizard-form" className="btn btn-primary">Send brief <ArrowRight size={16} /></button>
              )}
            </div>
          </>
        ) : (
          <div className="wizard-success">
            <span className="success-check"><Check size={30} /></span>
            <h3>Brief received!</h3>
            <p>Thanks {form.name.split(' ')[0] || 'there'} — we'll reply with a tailored plan within 24 hours.</p>
          </div>
        )}
      </div>
    </div>
  )
}
