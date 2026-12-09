import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, ArrowRight, Globe, Sliders, Rocket, Mail, Wallet, Command } from './Icons.jsx'

export default function CommandPalette({ open, onClose, onStartProject }) {
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef(null)

  const commands = useMemo(() => {
    const go = (href) => () => { onClose(); window.location.hash = href }
    return [
      { group: 'Actions', label: 'Start a project', hint: 'Open the project builder', icon: Rocket, run: () => { onClose(); onStartProject() } },
      { group: 'Actions', label: 'Email the studio', hint: 'contact@ajwatech.com', icon: Mail, run: () => { onClose(); window.location.href = 'mailto:contact@ajwatech.com' } },
      { group: 'Navigate', label: 'Services', hint: 'What we build', icon: Globe, run: go('#services') },
      { group: 'Navigate', label: 'Automations', hint: 'Automation engine', icon: Sliders, run: go('#automations') },
      { group: 'Navigate', label: 'Work', hint: 'Case studies', icon: Globe, run: go('#work') },
      { group: 'Navigate', label: 'Estimator', hint: 'Instant pricing', icon: Wallet, run: go('#pricing') },
      { group: 'Navigate', label: 'Care plans', hint: 'Monthly support', icon: Wallet, run: go('#plans') },
      { group: 'Navigate', label: 'FAQ', hint: 'Common questions', icon: Search, run: go('#faq') },
      { group: 'Navigate', label: 'Studio', hint: 'About AjwaTech', icon: Globe, run: go('#about') },
    ]
  }, [onClose, onStartProject])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter((c) => (c.label + ' ' + c.hint + ' ' + c.group).toLowerCase().includes(q))
  }, [commands, query])

  useEffect(() => {
    if (open) {
      setQuery(''); setCursor(0)
      window.setTimeout(() => inputRef.current?.focus(), 30)
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => {
      if (!open) return
      if (e.key === 'Escape') { onClose(); return }
      if (e.key === 'ArrowDown') { e.preventDefault(); setCursor((c) => Math.min(filtered.length - 1, c + 1)) }
      if (e.key === 'ArrowUp') { e.preventDefault(); setCursor((c) => Math.max(0, c - 1)) }
      if (e.key === 'Enter') { e.preventDefault(); filtered[cursor]?.run() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, filtered, cursor, onClose])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <div
      className={`palette-backdrop${open ? ' open' : ''}`}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      aria-hidden={!open}
    >
      <div className="palette">
        <div className="palette-search">
          <Search size={18} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setCursor(0) }}
            placeholder="Search actions and pages…"
            aria-label="Search commands"
          />
          <kbd>Esc</kbd>
        </div>

        <div className="palette-list">
          {filtered.length === 0 && <p className="palette-empty">No matches. Try “automation” or “pricing”.</p>}
          {filtered.map((c, i) => (
            <button
              key={c.label}
              className={`palette-item${i === cursor ? ' active' : ''}`}
              onMouseEnter={() => setCursor(i)}
              onClick={() => c.run()}
            >
              <span className="palette-item-icon"><c.icon size={17} /></span>
              <span className="palette-item-text"><strong>{c.label}</strong><small>{c.hint}</small></span>
              <span className="palette-group">{c.group}</span>
              <ArrowRight size={15} className="palette-go" />
            </button>
          ))}
        </div>

        <div className="palette-foot">
          <span><Command size={12} /> AjwaTech quick actions</span>
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate · <kbd>↵</kbd> select</span>
        </div>
      </div>
    </div>
  )
}
