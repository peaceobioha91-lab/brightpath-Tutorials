import { Geist } from 'next/font/google'
import type { Metadata } from 'next'
import { SiteFooter } from '../components/site-footer'
import { SiteHeader } from '../components/site-header'
import { BotpressWebchat } from '../components/botpress-webchat'
import './globals.css'

const sansFont = Geist({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-geist-sans',
})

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
      <body className={sansFont.variable}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <BotpressWebchat />
      </body>
    </html>
  )
}
