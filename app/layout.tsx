import type { Metadata } from 'next'
import { SiteFooter } from '../components/site-footer'
import { SiteHeader } from '../components/site-header'
import { BotpressWebchat } from '../components/botpress-webchat'
import { ScrollReveal } from '../components/scroll-reveal'
import { MobileRegister } from '../components/mobile-register'
import { SiteScrollRegion } from '../components/site-scroll-region'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'BrightPath Tutorials',
    template: '%s | BrightPath Tutorials',
  },
  description: 'BrightPath Tutorials',
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    siteName: 'BrightPath Tutorials',
    title: 'BrightPath Tutorials',
    description: 'BrightPath Tutorials in Uwasota, Benin City, Edo State, Nigeria.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <SiteScrollRegion>
          {children}
          <SiteFooter />
        </SiteScrollRegion>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'EducationalOrganization',
              name: 'BrightPath Tutorials',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Opposite St. Patrick Catholic Church, Uwasota',
                addressLocality: 'Benin City',
                addressRegion: 'Edo State',
                addressCountry: 'Nigeria',
              },
              telephone: '+2349049550642',
              email: 'peaceobioha91@gmail.com',
            }),
          }}
        />
        <BotpressWebchat />
        <ScrollReveal />
        <MobileRegister />
      </body>
    </html>
  )
}
