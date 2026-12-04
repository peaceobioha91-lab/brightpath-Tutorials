'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { siteNavigationLinks } from './site-navigation-links'

export function FooterNavigation() {
  const pathname = usePathname()

  return (
    <nav aria-label="Footer navigation">
      <ul className="site-footer__nav-list">
        {siteNavigationLinks.map((item) => (
          <li key={item.href}>
            <Link
              className="site-footer__link"
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
