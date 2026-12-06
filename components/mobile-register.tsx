'use client'

import { useEffect, useState } from 'react'
import { RegisterLink } from './register-link'

export function MobileRegister() {
  const [isFooterVisible, setIsFooterVisible] = useState(false)

  useEffect(() => {
    const footer = document.querySelector('.site-footer')
    if (!footer) return

    const observer = new IntersectionObserver(([entry]) => {
      setIsFooterVisible(entry.isIntersecting)
    })
    observer.observe(footer)
    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <aside className="mobile-register" aria-label="Register for classes" hidden={isFooterVisible}>
      <RegisterLink className="mobile-register__button" />
    </aside>
  )
}
