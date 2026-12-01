import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import { WORDMARK_PATH, WORDMARK_VIEWBOX } from '../assets/brand/wordmark'
import { Footer } from '../components/layout/Footer'
import { IconField, iconField } from '../components/three/IconField'
import { ContactForm } from '../components/ui/ContactForm'
import { contactForm, contactHero, contactInfo, contactMeta } from '../content/contact'
import { usePageMeta } from '../hooks/usePageMeta'
import { createIntro } from '../lib/intro'
import { animated, gsap, splitText, useGSAP } from '../lib/motion'

const Wordmark3D = lazy(() => import('../components/three/Wordmark3D'))

/** Flat stand-in while the 3D wordmark loads, or instead of it without WebGL. */
function FlatWordmark() {
  return (
    <svg className="ct-flat" viewBox={WORDMARK_VIEWBOX} aria-hidden="true">
      <defs>
        <linearGradient id="ctChrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6f7f9" /><stop offset=".45" stopColor="#8d939b" />
          <stop offset=".55" stopColor="#30343a" /><stop offset=".8" stopColor="#dfe3e8" /><stop offset="1" stopColor="#6f757e" />
        </linearGradient>
      </defs>
      <path fillRule="evenodd" fill="url(#ctChrome)" d={WORDMARK_PATH} />
    </svg>
  )
}

export function Contact() {
  usePageMeta(contactMeta.title, contactMeta.description)
  const root = useRef<HTMLElement>(null)
  const [failed3d, setFailed3d] = useState(false)
  const onFail = useCallback(() => setFailed3d(true), [])


  useGSAP(() => {
    if (!animated) return
    const q = gsap.utils.selector(root)
    const reverts: Array<() => void> = []
    const chars = (el: Element | undefined) => {
      if (!el) return []
      const s = splitText(el as HTMLElement, 'ch'); reverts.push(s.revert); return s.items
    }

    /* entrance: mark and icons fade up, headline rises */
    gsap.set(q('.ct-hero .line-in'), { yPercent: 115 })
    gsap.set(q('.ct-sub'), { opacity: 0, y: 14 })
    gsap.set(q('.ct-obj'), { opacity: 0, y: 40, scale: 0.94 })
    iconField.show = 0; iconField.out = 0
    const { tl, at } = createIntro()
    tl.to(q('.ct-obj'), { opacity: 1, y: 0, scale: 1, duration: 1.8, ease: 'expo.out' }, at - 0.1)
      .to(iconField, { show: 1, duration: 1.6, ease: 'power2.out' }, at + 0.2)
      .to(q('.ct-hero .line-in'), { yPercent: 0, duration: 1.3 }, at + 0.4)
      .to(q('.ct-sub'), { opacity: 1, y: 0 }, at + 0.7)

    /* hero stays put while dark bars rise over it from the bottom, then the form scrolls in */
    gsap.timeline({ scrollTrigger: { trigger: q('.ct-hero')[0], start: 'top top', end: '+=110%', pin: true, scrub: 0.6, anticipatePin: 1 } })
      .to(iconField, { out: 1, ease: 'power1.in', duration: 0.6 }, 0)
      .fromTo(q('.ct-wipe i'), { scaleY: 0 }, { scaleY: 1, ease: 'power2.in', duration: 0.7, stagger: { each: 0.08, from: 'end' } }, 0.15)

    /* form: kicker decodes, title letters come into focus in a loose order, fields rise */
    const kicker = q('.ct-form-head .cap')[0] as HTMLElement
    if (kicker) {
      const finalText = kicker.innerHTML
      const plain = kicker.innerText
      const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
      const state = { p: 0 }
      gsap.to(state, {
        p: 1, duration: 1.4, ease: 'none',
        scrollTrigger: { trigger: kicker, start: 'top 88%' },
        onStart: () => { kicker.style.minHeight = kicker.offsetHeight + 'px' },
        onUpdate: () => {
          /* letters settle left to right; the rest flicker as random capitals (line break kept) */
          let n = Math.floor(state.p * plain.length)
          kicker.innerHTML = plain.split('\n').map((line) => {
            const out = line.split('').map((c) => (n-- > 0 || c === ' ') ? c : (Math.random() < 0.5 ? glyphs[Math.floor(Math.random() * 26)] : '&nbsp;')).join('')
            n-- // the line break
            return out
          }).join('<br>')
        },
        onComplete: () => { kicker.innerHTML = finalText },
      })
      reverts.push(() => { kicker.innerHTML = finalText })
    }
    const title = chars(q('.ct-form-head h2')[0])
    gsap.fromTo(title, { opacity: 0, filter: 'blur(12px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.9, stagger: { each: 0.035, from: 'random' }, scrollTrigger: { trigger: q('.ct-form-head h2')[0], start: 'top 86%' } })
    gsap.from(q('.ct-form-head p:not(.cap)'), { y: 18, opacity: 0, scrollTrigger: { trigger: q('.ct-form-head h2')[0], start: 'top 80%' } })
    gsap.from(q('.ct-field, .ct-actions, .ct-or, .ct-book, .ct-alt'), { y: 30, opacity: 0, stagger: 0.06, duration: 1, scrollTrigger: { trigger: q('.ct-form')[0], start: 'top 88%' } })

    /* light info: big headings sharpen letter by letter, text follows */
    ;(q('.ct-info h2') as HTMLElement[]).forEach((h) => {
      const c = chars(h)
      gsap.fromTo(c, { opacity: 0, filter: 'blur(10px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.9, stagger: { each: 0.05, from: 'random' }, scrollTrigger: { trigger: h, start: 'top 90%' } })
    })
    gsap.from(q('.ct-info-col p, .ct-mail a'), { y: 20, opacity: 0, stagger: 0.05, scrollTrigger: { trigger: q('.ct-info')[0], start: 'top 75%' } })

    return () => { reverts.forEach((r) => r()); iconField.show = 1; iconField.out = 0 }
  }, { scope: root })

  return (
    <main ref={root}>
      <section className="ct-hero light" data-name="Contact">
        {/* the six glass AI icons from Services, three each side */}
        <IconField />
        {/* 3D: floating metal "Gentrixs" wordmark (Three.js). Keep it inside .ct-word[data-fit]: the text is sized to that box. */}
        <div className="ct-obj">
          <div className="ct-word" data-fit>
            {failed3d ? <FlatWordmark /> : (
              <Suspense fallback={<FlatWordmark />}><Wordmark3D onFail={onFail} still /></Suspense>
            )}
          </div>
        </div>
        <div className="ct-hero-text">
          <h1><span className="line"><span className="line-in">{contactHero.title}</span></span></h1>
          <p className="ct-sub">{contactHero.sub}</p>
        </div>
        <div className="ct-wipe" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div>
      </section>

      <section className="ct-form-wrap" id="contact-form">
        <div className="ct-form-head">
          <p className="cap">{contactForm.kicker[0]}<br />{contactForm.kicker[1]}</p>
          <h2>{contactForm.title}</h2>
          <p>{contactForm.sub[0]}<br />{contactForm.sub[1]}</p>
        </div>

        <ContactForm idp="ct" />
      </section>

      <section className="ct-info light">
        <div className="ct-info-col">
          <h2>{contactInfo.location.title}</h2>
          <p>{contactInfo.location.lines.map((l, i) => <span key={i}>{l}<br /></span>)}</p>
        </div>
        <div className="ct-info-col">
          <h2>{contactInfo.join.title}</h2>
          {contactInfo.join.lines.map((l) => <p key={l}>{l}</p>)}
        </div>
        <div className="ct-info-col ct-mail">
          <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
          <p>Or reach out with the form above.</p>
        </div>
        <div className="ct-star" aria-hidden="true"><span>✦</span></div>
      </section>

      <section className="contact ct-end"><Footer /></section>
    </main>
  )
}
