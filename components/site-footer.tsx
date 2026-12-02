import Link from 'next/link'
import { BrandMark } from './brand-mark'
import { RegisterLink } from './register-link'
import { siteNavigationLinks } from './site-navigation-links'

export function SiteFooter() {
  const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '')
  const hasWhatsAppNumber = whatsappNumber.length >= 7 && whatsappNumber.length <= 15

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
          <p>
            Phone:{' '}
            <a className="site-footer__contact-link" href="tel:+2349049550642">
              09049550642
            </a>
          </p>
          <p>
            Email:{' '}
            <a className="site-footer__contact-link" href="mailto:peaceobioha91@gmail.com">
              peaceobioha91@gmail.com
            </a>
          </p>
          {hasWhatsAppNumber && (
            <p>
              WhatsApp:{' '}
              <a
                className="site-footer__contact-link"
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                +{whatsappNumber}
              </a>
            </p>
          )}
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
