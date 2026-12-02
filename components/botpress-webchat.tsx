'use client'

import Script from 'next/script'
import { useState } from 'react'

const botpressConfigScript =
  'https://files.bpcontent.cloud/2026/12/01/11/20261201111710-W6HHF4BX.js'

export function BotpressWebchat() {
  const [injectReady, setInjectReady] = useState(false)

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
