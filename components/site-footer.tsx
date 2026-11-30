import Link from 'next/link'
import { BrandMark } from './brand-mark'
import { RegisterLink } from './register-link'
import { siteNavigationLinks } from './site-navigation-links'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <Link className="site-footer__brand" href="/" aria-label="BrightPath Tutorials home">
          <BrandMark className="site-footer__brand-mark" />
          <span>BrightPath Tutorials</span>
        </Link>

        <div className="site-footer__details">
          <h2>Visit us</h2>
          <address>Opposite St. Patrick Catholic Church, Uwasota, Benin City, Edo State, Nigeria.</address>
          <p>Administrative replies: weekday mornings.</p>
          <p>Phone, WhatsApp and email details: to be confirmed.</p>
          <RegisterLink className="site-footer__register" />
        </div>

        <nav aria-label="Footer navigation">
          <ul className="site-footer__nav-list">
            {siteNavigationLinks.map((item) => (
              <li key={item.href}>
                <Link className="site-footer__link" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="site-footer__bottom">
        <p>BrightPath Tutorials</p>
      </div>
    </footer>
  )
}
