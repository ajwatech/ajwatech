import { navLinks } from '../data/siteData.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img src="/assets/ajwatechLogo.png" alt="AjwaTech" />
          <p>Websites, CRM systems, Android apps and automation — made simple.</p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
          <a href="mailto:contact@ajwatech.com">Email us</a>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} AjwaTech. All rights reserved.</span>
      </div>
    </footer>
  )
}
