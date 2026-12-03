type BrandMarkProps = {
  className: string
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none" focusable="false">
        <circle cx="24" cy="10" r="3.5" fill="var(--accent)" />
        <path
          d="M24 35c-5-4-11-5-17-3V16c6-2 12-1 17 3m0 16c5-4 11-5 17-3V16c-6-2-12-1-17 3m0 16V19m0 9v-9m-4 4 4-4 4 4"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.25"
        />
      </svg>
    </span>
  )
}
