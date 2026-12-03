'use client'

import { useEffect, useState } from 'react'

const THEME_STORAGE_KEY = 'brightpath-theme'

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
    const shouldUseDark = savedTheme
      ? savedTheme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches

    document.documentElement.dataset.theme = shouldUseDark ? 'dark' : 'light'
    setIsDark(shouldUseDark)
  }, [])

  function toggleTheme() {
    const nextIsDark = !isDark
    document.documentElement.dataset.theme = nextIsDark ? 'dark' : 'light'
    window.localStorage.setItem(THEME_STORAGE_KEY, nextIsDark ? 'dark' : 'light')
    setIsDark(nextIsDark)
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-pressed={isDark}
      onClick={toggleTheme}
    >
      {isDark ? 'Light mode' : 'Dark mode'}
    </button>
  )
}
