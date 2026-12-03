import type { Metadata } from 'next'
import { SiteFooter } from '../components/site-footer'
import { SiteHeader } from '../components/site-header'
import { BotpressWebchat } from '../components/botpress-webchat'
import { ScrollReveal } from '../components/scroll-reveal'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'BrightPath Tutorials',
    template: '%s | BrightPath Tutorials',
  },
  description: 'BrightPath Tutorials',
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
        {children}
        <SiteFooter />
        <BotpressWebchat />
        <ScrollReveal />
      </body>
    </html>
  )
}
