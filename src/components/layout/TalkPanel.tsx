import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useLocation } from 'react-router'
import { wordmarkMask } from '../../assets/brand/wordmark'
import { talkPanel } from '../../content/contact'
import { animated, gsap, splitText, useGSAP } from '../../lib/motion'
import { useUI } from '../../lib/ui-context'
import { ContactForm } from '../ui/ContactForm'

const clock = () => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())

/**
 * Full-screen "Let's talk" panel, opened from the header button.
 * Dark side: headline whose last word keeps changing, studio facts and the local time in Coimbatore.
 * Light side: the shared project form, sliding in from the right.
 * Esc or the header button closes it. Opening and closing is CSS (.talk-open); the entrance details are GSAP.
 */
export function TalkPanel() {
  const { talkOpen, setTalk } = useUI()
  const root = useRef<HTMLDivElement>(null)
  const word = useRef<HTMLSpanElement>(null)
  const [time, setTime] = useState(clock)
  const { pathname } = useLocation()

  /* a route change (for example a link inside the panel) closes it */
  useEffect(() => { setTalk(false) }, [pathname, setTalk])

  /* live clock while the panel is open */
  useEffect(() => {
    if (!talkOpen) return
    setTime(clock())
    const id = window.setInterval(() => setTime(clock()), 20000)
    return () => window.clearInterval(id)
  }, [talkOpen])

  /* focus: into the form on open, back to the header button on close; Tab stays inside the panel and the header */
  useEffect(() => {
    if (!talkOpen) return
    const opener = document.activeElement as HTMLElement | null
    const t = window.setTimeout(() => root.current?.querySelector<HTMLElement>('input')?.focus({ preventScroll: true }), animated ? 900 : 50)
    return () => { window.clearTimeout(t); opener?.focus?.({ preventScroll: true }) }
  }, [talkOpen])

  useGSAP(() => {
    if (!animated || !talkOpen || !root.current) return
    const q = gsap.utils.selector(root)
    const split = splitText(q('.tk-title-a')[0] as HTMLElement, 'ch')
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.fromTo(q('.tk-side-bg i'), { scaleY: 0 }, { scaleY: 1, duration: 0.9, stagger: { each: 0.05, from: 'end' }, ease: 'power3.inOut' }, 0)
      .fromTo(q('.tk-panel'), { xPercent: 100 }, { xPercent: 0, duration: 1.1 }, 0.15)
      .fromTo(q('.tk-kicker'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8 }, 0.45)
      .fromTo(split.items, { opacity: 0, filter: 'blur(14px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out', stagger: { each: 0.03, from: 'random' } }, 0.45)
      .fromTo(q('.tk-word'), { opacity: 0, yPercent: 60 }, { opacity: 1, yPercent: 0, duration: 0.9 }, 0.8)
      .fromTo(q('.tk-sub, .tk-facts li, .tk-mark'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.07 }, 0.75)
      .fromTo(q('.tk-panel-head > *, .tk-panel .ct-field, .tk-panel .ct-actions, .tk-panel .ct-alt'),
        { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.05, clearProps: 'transform' }, 0.55)

    /* the last word of the headline swaps every few seconds */
    let i = 0
    const el = word.current
    const swap = window.setInterval(() => {
      if (!el) return
      i = (i + 1) % talkPanel.words.length
      gsap.timeline()
        .to(el, { opacity: 0, yPercent: -40, filter: 'blur(10px)', duration: 0.35, ease: 'power2.in' })
        .add(() => { el.textContent = talkPanel.words[i] })
        .fromTo(el, { opacity: 0, yPercent: 50, filter: 'blur(10px)' }, { opacity: 1, yPercent: 0, filter: 'blur(0px)', duration: 0.6, ease: 'expo.out' })
    }, 2600)
    return () => { window.clearInterval(swap); tl.kill(); split.revert(); if (el) { gsap.killTweensOf(el); gsap.set(el, { clearProps: 'all' }); el.textContent = talkPanel.words[0] } }
  }, { scope: root, dependencies: [talkOpen] })

  return (
    <div className="tk" id="talk" ref={root} role="dialog" aria-modal="true" aria-label="Start a project" inert={!talkOpen} data-lenis-prevent>
      <div className="tk-side">
        <div className="tk-side-bg" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div>
        <p className="cap tk-kicker">{talkPanel.kicker}</p>
        <div className="tk-head">
          <p className="tk-title" role="heading" aria-level={2}>
            <span className="tk-title-a">{talkPanel.title.join(' ')}</span>{' '}
            <span className="tk-word" ref={word}>{talkPanel.words[0]}</span>
          </p>
          <p className="tk-sub">{talkPanel.sub}</p>
        </div>
        <div className="tk-foot">
          <ul className="tk-facts">
            {talkPanel.facts.map((f) => (
              <li key={f.label}><span className="cap">{f.label}</span><span>{f.value}{f.label === 'Based in' && <em> · {time} IST</em>}</span></li>
            ))}
          </ul>
          <div className="tk-mark" aria-hidden="true" style={{ '--wordmark-mask': wordmarkMask } as CSSProperties} />
        </div>
      </div>
      <div className="tk-panel light">
        <div className="tk-panel-head">
          <p className="cap">{talkPanel.formTitle}</p>
          <button className="tk-close" type="button" onClick={() => setTalk(false)} aria-label="Close">×</button>
        </div>
        <ContactForm idp="tk" booking={false} />
      </div>
    </div>
  )
}
