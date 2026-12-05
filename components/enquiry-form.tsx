'use client'

import { useState, type FormEvent } from 'react'

type EnquiryField = 'name' | 'phone' | 'programme' | 'classLevel'
type EnquiryErrors = Partial<Record<EnquiryField, string>>

export function EnquiryForm() {
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [submitError, setSubmitError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    const name = String(values.get('name') ?? '').trim()
    const phone = String(values.get('phone') ?? '').trim()
    const programme = String(values.get('programme') ?? '').trim()
    const classLevel = String(values.get('classLevel') ?? '').trim()
    const nextErrors: EnquiryErrors = {}

    if (!name) nextErrors.name = 'Enter the student or parent name.'
    if (!phone) nextErrors.phone = 'Enter a phone number.'
    else if (!/^\+?[\d\s()-]+$/.test(phone) || phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Enter a valid phone number.'
    }
    if (!programme) nextErrors.programme = 'Choose a programme.'
    if (!classLevel) nextErrors.classLevel = 'Enter the class level.'

    setErrors(nextErrors)
    setSubmitError('')

    if (Object.keys(nextErrors).length > 0) {
      setSubmitError('Please check the highlighted fields and try again.')
      form.querySelector<HTMLElement>(`#enquiry-${Object.keys(nextErrors)[0]}`)?.focus()
      return
    }

    const message = [
      'Hello BrightPath Tutorials, I want to make an enquiry.',
      `Student/parent name: ${name}`,
      `Phone number: ${phone}`,
      `Programme: ${programme}`,
      `Class level: ${classLevel}`,
    ].join('\n')

    window.open(`https://wa.me/2349049550642?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  function clearError(field: EnquiryField) {
    setErrors((current) => ({ ...current, [field]: undefined }))
    setSubmitError('')
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="enquiry-form__field">
        <label htmlFor="enquiry-name">Student or parent name</label>
        <input id="enquiry-name" name="name" autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'enquiry-name-error' : undefined} onChange={() => clearError('name')} />
        {errors.name && <p className="enquiry-form__error" id="enquiry-name-error">{errors.name}</p>}
      </div>
      <div className="enquiry-form__field">
        <label htmlFor="enquiry-phone">Phone number</label>
        <input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined} onChange={() => clearError('phone')} />
        {errors.phone && <p className="enquiry-form__error" id="enquiry-phone-error">{errors.phone}</p>}
      </div>
      <div className="enquiry-form__field">
        <label htmlFor="enquiry-programme">Programme</label>
        <select id="enquiry-programme" name="programme" required defaultValue="" aria-invalid={Boolean(errors.programme)} aria-describedby={errors.programme ? 'enquiry-programme-error' : undefined} onChange={() => clearError('programme')}>
          <option value="" disabled>Choose a programme</option>
          <option value="WAEC">WAEC</option>
          <option value="JAMB">JAMB</option>
          <option value="Post-UTME">Post-UTME</option>
        </select>
        {errors.programme && <p className="enquiry-form__error" id="enquiry-programme-error">{errors.programme}</p>}
      </div>
      <div className="enquiry-form__field">
        <label htmlFor="enquiry-classLevel">Class level</label>
        <input id="enquiry-classLevel" name="classLevel" required aria-invalid={Boolean(errors.classLevel)} aria-describedby={errors.classLevel ? 'enquiry-classLevel-error' : undefined} onChange={() => clearError('classLevel')} />
        {errors.classLevel && <p className="enquiry-form__error" id="enquiry-classLevel-error">{errors.classLevel}</p>}
      </div>
      {submitError && <p className="enquiry-form__summary" role="alert">{submitError}</p>}
      <button className="register-button" type="submit">Send enquiry on WhatsApp</button>
    </form>
  )
}
