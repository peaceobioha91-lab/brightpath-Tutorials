'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'

export function SiteScrollRegion({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const regionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const region = regionRef.current
    if (!region) return

    const frame = window.requestAnimationFrame(() => {
      const hash = window.location.hash.slice(1)
      if (hash) {
        let targetId = hash
        try {
          targetId = decodeURIComponent(hash)
        } catch {
          // Keep the raw fragment if it is not valid URI encoding.
        }
        const target = document.getElementById(targetId)
        if (target && region.contains(target)) target.scrollIntoView({ block: 'start' })
      } else {
        region.scrollTop = 0
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pathname])

  return (
    <div className="site-scroll-region" ref={regionRef}>
      {children}
    </div>
  )
}
