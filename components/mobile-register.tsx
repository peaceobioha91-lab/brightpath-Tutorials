'use client'

import { useEffect, useState } from 'react'
import { RegisterLink } from './register-link'

export function MobileRegister() {
  const [isFooterVisible, setIsFooterVisible] = useState(false)

  useEffect(() => {
    const footer = document.querySelector('.site-footer')
    if (!footer) return

    document.body.classList.add('has-mobile-register')
    const observer = new IntersectionObserver(([entry]) => {
      setIsFooterVisible(entry.isIntersecting)
      document.body.classList.toggle('has-mobile-register', !entry.isIntersecting)
    })
    observer.observe(footer)
    return () => {
      observer.disconnect()
      document.body.classList.remove('has-mobile-register')
    }
  }, [])

  return (
    <aside className="mobile-register" aria-label="Register for classes" hidden={isFooterVisible}>
      <RegisterLink className="mobile-register__button" />
    </aside>
  )
}
