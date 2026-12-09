import { useEffect, useState } from 'react'
import { navLinks } from '../data/siteData.js'
import { ArrowRight } from './Icons.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' menu-open' : ''}`}>
      <div className="header-inner">
        <a href="#top" className="brand" onClick={close} aria-label="AjwaTech home">
          <img src="/assets/ajwatechLogo.png" alt="AjwaTech" />
        </a>

        <nav className="nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">{link.label}</a>
          ))}
        </nav>

        <div className="header-right">
          <a href="#contact" className="btn btn-sm header-cta">
            Start a project <ArrowRight size={15} />
          </a>
          <button
            className={`menu-btn${open ? ' is-open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span /><span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile navigation">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              style={{ transitionDelay: open ? `${80 + i * 45}ms` : '0ms' }}
            >
              <span className="mobile-index">0{i + 1}</span>
              {link.label}
              <ArrowRight size={18} />
            </a>
          ))}
        </nav>
        <div className="mobile-foot">
          <a href="#contact" className="btn" onClick={close}>Start a project <ArrowRight size={16} /></a>
          <p>contact@ajwatech.com · India · Bahrain · Saudi Arabia</p>
        </div>
      </div>
    </header>
  )
}
