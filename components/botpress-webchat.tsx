'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'

const botpressConfigScript =
  'https://files.bpcontent.cloud/2026/12/01/11/20261201111710-W6HHF4BX.js'

export function BotpressWebchat() {
  const [injectReady, setInjectReady] = useState(false)

  useEffect(() => {
    if (!injectReady) return

    const hero = document.querySelector('.home-hero')
    let heroObserver: IntersectionObserver | undefined
    const interval = window.setInterval(() => {
      const launcher = document
        .querySelector<HTMLElement>('.bpChatContainer')
        ?.querySelector<HTMLElement>('#fab-root')
        ?.shadowRoot?.querySelector<HTMLElement>('.bpFabWrapper')

      if (!launcher) return

      window.clearInterval(interval)
      window.clearTimeout(timeout)

      Object.assign(launcher.style, {
        width: '56px',
        height: '56px',
        right: 'max(env(safe-area-inset-right), 1.25rem)',
        bottom: 'max(env(safe-area-inset-bottom), 1.25rem)',
        transform: 'scale(0.875)',
        transformOrigin: 'bottom right',
        transition: 'opacity 180ms ease, visibility 180ms ease',
      })

      const hideOverHero = (isVisible: boolean) => {
        launcher.style.opacity = isVisible ? '0' : '1'
        launcher.style.visibility = isVisible ? 'hidden' : 'visible'
        launcher.style.pointerEvents = isVisible ? 'none' : 'auto'
      }

      heroObserver = hero
        ? new IntersectionObserver(([entry]) => hideOverHero(entry.isIntersecting), {
            threshold: 0.05,
          })
        : undefined

      if (hero && heroObserver) heroObserver.observe(hero)
    }, 100)

    const timeout = window.setTimeout(() => window.clearInterval(interval), 15000)
    return () => {
      window.clearInterval(interval)
      window.clearTimeout(timeout)
      heroObserver?.disconnect()
    }
  }, [injectReady])

  return (
    <>
      <Script
        id="botpress-webchat-inject"
        src="https://cdn.botpress.cloud/webchat/v3.7/inject.js"
        strategy="lazyOnload"
        onLoad={() => setInjectReady(true)}
      />
      {injectReady ? (
        <Script
          id="brightpath-botpress-config"
          src={botpressConfigScript}
          strategy="afterInteractive"
        />
      ) : null}
    </>
  )
}
