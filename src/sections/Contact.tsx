import { useEffect, useRef, useState, type FormEvent } from 'react'
import { contact, serviceOptions } from '../content/home'
import { Footer } from '../components/layout/Footer'
import { submitContact } from '../lib/api'
import { animated, fillText, gsap, useGSAP } from '../lib/motion'
import type { ContactPayload } from '../types/content'

const istTime = () => {
  try {
    return new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date()) + ' IST'
  } catch { return 'IST' }
}

export function Contact() {
  const root = useRef<HTMLElement>(null)
  const [clock, setClock] = useState(istTime)
  const [form, setForm] = useState<ContactPayload>({ name: '', email: '', service: serviceOptions[0], message: '' })
  const [status, setStatus] = useState<{ busy: boolean; msg: string }>({ busy: false, msg: '' })

  useEffect(() => {
    const id = window.setInterval(() => setClock(istTime()), 30000)
    return () => window.clearInterval(id)
  }, [])

  useGSAP(() => {
    if (!animated) return
    const q = gsap.utils.selector(root)
    const revert = fillText(q('h2')[0] as HTMLElement)
    gsap.from(q('.links, .cols > div, .fld, .form-foot'), { y: 36, opacity: 0, stagger: 0.06, scrollTrigger: { trigger: q('.contact-top')[0], start: 'top 80%' } })
    return revert
  }, { scope: root })

  const set = (k: keyof ContactPayload) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setStatus({ busy: false, msg: 'Add your name and a valid email first.' })
      return
    }
    setStatus({ busy: true, msg: 'Sending…' })
    const res = await submitContact({ ...form, name: form.name.trim(), email: form.email.trim() })
    if (!res.ok) return setStatus({ busy: false, msg: res.error })
    setStatus({ busy: false, msg: res.demo ? 'Demo form: nothing was sent. Set VITE_API_URL to connect the backend.' : 'Thanks. We will reply within one working day.' })
    if (!res.demo) setForm({ name: '', email: '', service: serviceOptions[0], message: '' })
  }

  return (
    <section className="contact" id="contact" data-name="Contact" ref={root}>
      <div className="contact-top">
        <div>
          <h2>Ready to hand off the busywork?</h2>
          <div className="links">
            <a className="ulink" href={`mailto:${contact.email}`}>Email the studio</a>
            <a className="ulink" href="#home">Back to top</a>
          </div>
          <div className="cols">
            <div><p className="cap">Business enquiry</p><a href={`mailto:${contact.email}`}>{contact.email}</a><br /><span className="mut">{contact.address}</span></div>
            <div><p className="cap">Studio</p>{contact.city}<br /><span>{clock}</span></div>
            <div><p className="cap">Social</p>{contact.social.slice(0, 2).join(' · ')}<br />{contact.social.slice(2).join(' · ')}</div>
          </div>
        </div>
        <form onSubmit={onSubmit} noValidate>
          <div className="fld"><label htmlFor="f-name">Your name</label><input id="f-name" name="name" autoComplete="name" placeholder="Jane Doe" required value={form.name} onChange={set('name')} /></div>
          <div className="fld"><label htmlFor="f-email">Email</label><input id="f-email" name="email" type="email" autoComplete="email" placeholder="jane@company.com" required value={form.email} onChange={set('email')} /></div>
          <div className="fld"><label htmlFor="f-svc">What do you need?</label>
            <select id="f-svc" name="service" value={form.service} onChange={set('service')}>{serviceOptions.map((o) => <option key={o}>{o}</option>)}</select>
          </div>
          <div className="fld"><label htmlFor="f-msg">Project in a few lines</label><textarea id="f-msg" name="message" rows={2} placeholder="The job, the tools you use, the deadline" value={form.message} onChange={set('message')} /></div>
          <div className="form-foot">
            <button className="ulink" type="submit" disabled={status.busy}>Send brief</button>
            <p className="form-msg" role="status">{status.msg}</p>
          </div>
        </form>
      </div>
      <Footer />
    </section>
  )
}
