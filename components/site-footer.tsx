import Link from 'next/link'
import { BrandMark } from './brand-mark'
import { RegisterLink } from './register-link'
import { FooterNavigation } from './footer-navigation'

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

        <FooterNavigation />
      </div>
      <div className="site-footer__bottom">
        <p>BrightPath Tutorials</p>
      </div>
    </footer>
  )
}
