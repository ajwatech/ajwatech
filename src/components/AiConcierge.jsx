import { useEffect, useRef, useState } from 'react'
import { conciergeIntents, conciergeQuickReplies } from '../data/siteData.js'
import { Bot, Send, Close, Sparkles } from './Icons.jsx'

const GREETING = 'Hi, I\'m Ajwa AI — your guide to what we build. Ask me about services, pricing or timelines, or start a project brief.'

export default function AiConcierge({ onStartProject }) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState([{ role: 'bot', text: GREETING }])
  const bodyRef = useRef(null)

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [messages, typing, open])

  const reply = (text) => {
    const lower = text.toLowerCase()
    const intent = conciergeIntents.find((it) => it.keys.some((k) => lower.includes(k)))
    setTyping(true)
    window.setTimeout(() => {
      setTyping(false)
      setMessages((m) => [...m, { role: 'bot', text: intent ? intent.reply : 'Great question! I can help with websites, automations, pricing, timelines and support. Tell me a little more, or start a project brief and we\'ll reply within 24 hours.', action: intent?.action }])
    }, 650)
  }

  const send = (text) => {
    const value = (text ?? input).trim()
    if (!value) return
    setMessages((m) => [...m, { role: 'user', text: value }])
    setInput('')
    reply(value)
  }

  const runAction = (action) => {
    if (!action) return
    if (action.type === 'project') { setOpen(false); onStartProject(action.value) }
    else if (action.type === 'estimator') { setOpen(false); document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' }) }
    else if (action.type === 'plans') { setOpen(false); document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' }) }
  }

  return (
    <>
      <button className={`concierge-fab${open ? ' open' : ''}`} onClick={() => setOpen((v) => !v)} aria-label="Open AI concierge">
        {open ? <Close size={22} /> : <Bot size={24} />}
        {!open && <span className="concierge-ping" />}
      </button>

      <div className={`concierge-panel${open ? ' open' : ''}`} role="dialog" aria-label="AI concierge" aria-hidden={!open}>
        <div className="concierge-head">
          <span className="concierge-avatar"><Bot size={18} /></span>
          <div>
            <strong>Ajwa AI</strong>
            <span className="concierge-status"><i /> Online · replies instantly</span>
          </div>
        </div>

        <div className="concierge-body" ref={bodyRef}>
          {messages.map((m, i) => (
            <div key={i} className={`msg msg-${m.role}`}>
              {m.role === 'bot' && <span className="msg-avatar"><Sparkles size={13} /></span>}
              <div className="msg-bubble">
                <p>{m.text}</p>
                {m.action && (
                  <button className="msg-action" onClick={() => runAction(m.action)}>{m.action.label}</button>
                )}
              </div>
            </div>
          ))}
          {typing && (
            <div className="msg msg-bot">
              <span className="msg-avatar"><Sparkles size={13} /></span>
              <div className="msg-bubble typing"><i /><i /><i /></div>
            </div>
          )}
        </div>

        <div className="concierge-quick">
          {conciergeQuickReplies.map((q) => (
            <button key={q} onClick={() => send(q)}>{q}</button>
          ))}
        </div>

        <form className="concierge-input" onSubmit={(e) => { e.preventDefault(); send() }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask anything…" aria-label="Message" />
          <button type="submit" aria-label="Send"><Send size={17} /></button>
        </form>
      </div>
    </>
  )
}
