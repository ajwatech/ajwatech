import { navLinks } from '../data/siteData.js'
import { ArrowRight } from './Icons.jsx'

const serviceLinks = [
  { label: 'Websites & web apps', href: '#services' },
  { label: 'Custom CRM systems', href: '#services' },
  { label: 'Android applications', href: '#services' },
  { label: 'Business automation', href: '#service-automation' },
]

const studioLinks = [
  { label: 'Our process', href: '#process' },
  { label: 'Frequently asked', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <span className="footer-wordmark">AjwaTech</span>
          <p>
            A calm digital studio building premium websites, CRM systems, Android
            apps and automations for ambitious teams.
          </p>
          <a className="footer-mail" href="mailto:contact@ajwatech.com">
            contact@ajwatech.com <ArrowRight size={15} />
          </a>
        </div>

        <div className="footer-cols">
          <div>
            <h3>Services</h3>
            {serviceLinks.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
          </div>
          <div>
            <h3>Studio</h3>
            {studioLinks.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
          </div>
          <div>
            <h3>Navigate</h3>
            {navLinks.slice(0, 3).map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} AjwaTech. All rights reserved.</span>
        <span>Designed &amp; engineered with care.</span>
        <a href="#top">Back to top ↑</a>
      </div>

      <div className="footer-word" aria-hidden="true">AjwaTech</div>
    </footer>
  )
}
