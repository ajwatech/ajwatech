import { useEffect, useState } from 'react'
import { navLinks } from '../data/siteData.js'

export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className="site-header">
      <div className="header-shell">
        <a href="#hero" className="brand" onClick={() => setOpen(false)}>
          <img src="/assets/ajwatechLogo.png" alt="AjwaTech" />
        </a>

        <nav className="nav-menu" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-item">{link.label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <a href="#contact" className="btn btn-pink btn-sm">GET A QUOTE</a>
          <button
            className={`mobile-toggle${open ? ' open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <nav id="mobile-nav" className={`mobile-nav${open ? ' open' : ''}`} aria-label="Mobile navigation">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
        ))}
        <a href="#contact" className="btn btn-pink" onClick={() => setOpen(false)}>GET A QUOTE</a>
      </nav>
    </header>
  )
}
