import { useState, type FormEvent } from 'react'
import { contactForm, contactInfo } from '../../content/contact'
import { submitContact } from '../../lib/api'
import type { ContactPayload } from '../../types/content'

type Errors = Partial<Record<'name' | 'email' | 'service' | 'message', string>>
const EMPTY: ContactPayload = { name: '', email: '', company: '', service: '', message: '', budget: '', website: '' }

/**
 * The project inquiry form, the "or" divider, the booking button and the email line.
 * Used by the Contact page and by the "Let's talk" panel; `idp` keeps field ids unique when both are on screen.
 * `booking={false}` hides the "or" divider and the Book-a-call button (the panel does).
 * Sending goes through submitContact() in lib/api.ts.
 */
export function ContactForm({ idp, booking = true }: { idp: string; booking?: boolean }) {
  const [form, setForm] = useState<ContactPayload>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<{ busy: boolean; msg: string; ok?: boolean }>({ busy: false, msg: '' })

  const set = (k: keyof ContactPayload) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k as keyof Errors]) setErrors((x) => ({ ...x, [k]: undefined }))
  }

  function validate(): Errors {
    const e: Errors = {}
    if (!form.name.trim()) e.name = 'Please add your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = 'Please add a valid email.'
    if (!form.service) e.service = 'Pick the closest service.'
    if (form.message.trim().length < 10) e.message = 'A line or two about the project helps us reply well.'
    return e
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      setStatus({ busy: false, msg: '' })
      document.getElementById(`${idp}-${Object.keys(e)[0]}`)?.focus()
      return
    }
    setStatus({ busy: true, msg: 'Sending…' })
    const res = await submitContact({ ...form, name: form.name.trim(), email: form.email.trim() })
    if (!res.ok) return setStatus({ busy: false, msg: res.error, ok: false })
    if (res.demo) return setStatus({ busy: false, msg: 'Demo form: nothing was sent. Set VITE_API_URL to connect the backend.', ok: true })
    setForm(EMPTY)
    setStatus({ busy: false, msg: 'Thank you. We will reply within one business day.', ok: true })
  }

  const field = (k: keyof Errors) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${idp}-${k}-err` : undefined })

  return (
    <>
      <form className="ct-form" onSubmit={onSubmit} noValidate>
        <div className="ct-field">
          <label className="sr-only" htmlFor={`${idp}-name`}>Full name</label>
          <input id={`${idp}-name`} autoComplete="name" placeholder="Full name" value={form.name} onChange={set('name')} {...field('name')} />
          {errors.name && <span className="ct-err" id={`${idp}-name-err`}>{errors.name}</span>}
        </div>
        <div className="ct-field">
          <label className="sr-only" htmlFor={`${idp}-email`}>Email address</label>
          <input id={`${idp}-email`} type="email" autoComplete="email" placeholder="Email address" value={form.email} onChange={set('email')} {...field('email')} />
          {errors.email && <span className="ct-err" id={`${idp}-email-err`}>{errors.email}</span>}
        </div>
        <div className="ct-field">
          <label className="sr-only" htmlFor={`${idp}-company`}>Company or website</label>
          <input id={`${idp}-company`} autoComplete="organization" placeholder="Company / website name" value={form.company} onChange={set('company')} />
        </div>
        <div className="ct-field ct-select">
          <label className="sr-only" htmlFor={`${idp}-service`}>Service</label>
          <select id={`${idp}-service`} value={form.service} onChange={set('service')} className={form.service ? '' : 'empty'} {...field('service')}>
            <option value="" disabled>Select a service</option>
            {contactForm.services.map((o) => <option key={o}>{o}</option>)}
          </select>
          {errors.service && <span className="ct-err" id={`${idp}-service-err`}>{errors.service}</span>}
        </div>
        <div className="ct-field ct-wide">
          <label className="sr-only" htmlFor={`${idp}-message`}>About the project</label>
          <textarea id={`${idp}-message`} rows={4} placeholder="Share a little about your goals, timeline and requirements…" value={form.message} onChange={set('message')} {...field('message')} />
          {errors.message && <span className="ct-err" id={`${idp}-message-err`}>{errors.message}</span>}
        </div>
        <div className="ct-field ct-select">
          <label className="sr-only" htmlFor={`${idp}-budget`}>Estimated budget</label>
          <select id={`${idp}-budget`} value={form.budget} onChange={set('budget')} className={form.budget ? '' : 'empty'}>
            <option value="" disabled>Select your estimated budget</option>
            {contactForm.budgets.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        {/* honeypot: hidden from people, bots fill it */}
        <input className="ct-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={form.website} onChange={set('website')} />
        <div className="ct-actions">
          <button className="ulink" type="submit" disabled={status.busy}>{status.busy ? 'Sending…' : 'Send inquiry'}</button>
        </div>
        <p className={`ct-status${status.ok === false ? ' bad' : ''}`} role="status">{status.msg}</p>
      </form>

      {booking && (
        <>
        <div className="ct-or" aria-hidden="true"><span>or</span></div>
        <a className="ct-book" href={contactForm.bookingUrl}>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><rect x="2.5" y="4" width="15" height="13" rx="2" /><path d="M2.5 8h15M6.5 2.5v3M13.5 2.5v3" /><circle cx="13" cy="13" r="2.4" /><path d="M13 12v1.2l.8.6" /></svg>
          <span>Book a 30-minute call</span>
        </a>
        </>
      )}
      <p className="ct-alt">Prefer email? <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></p>
    </>
  )
}
