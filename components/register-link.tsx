const registerMessage = 'Hello BrightPath Tutorials, I want to register for classes.'

type RegisterLinkProps = {
  className?: string
}

export function RegisterLink({ className = '' }: RegisterLinkProps) {
  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ''
  const number = rawNumber.replace(/\D/g, '')
  const canRegister = number.length >= 7 && number.length <= 15
  const classes = `register-button${className ? ` ${className}` : ''}`

  if (!canRegister) {
    return (
      <button
        className={`${classes} register-button--unavailable`}
        type="button"
        disabled
        title="Set NEXT_PUBLIC_WHATSAPP_NUMBER to enable registration."
      >
        Register
      </button>
    )
  }

  const href = `https://wa.me/${number}?text=${encodeURIComponent(registerMessage)}`

  return (
    <a className={classes} href={href} target="_blank" rel="noopener noreferrer">
      Register
    </a>
  )
}
