import { useCallback, useEffect, useRef, useState } from 'react'
import { testimonials, testimonialsAreSamples } from '../content/home'
import { animated, fillText, gsap, lenis, reduceMotion, useGSAP } from '../lib/motion'

/**
 * With motion: the section pins and quotes travel sideways as you scroll; arrows scroll to a quote.
 * Without motion: a normal slider (arrows, swipe, auto-advance while visible).
 */
export function Testimonials() {
  const root = useRef<HTMLElement>(null)
  const row = useRef<HTMLDivElement>(null)
  const [cur, setCur] = useState(0)
  const curRef = useRef(0)
  const jumpRef = useRef<((i: number) => void) | null>(null)
  const n = testimonials.length

  const go = useCallback((i: number) => {
    const next = (i + n) % n
    curRef.current = next
    setCur(next)
  }, [n])

  useGSAP(() => {
    if (!animated) return
    const revert = fillText(root.current!.querySelector('h2'))
    const r = row.current!
    const step = () => (r.children[1] as HTMLElement).offsetLeft - (r.children[0] as HTMLElement).offsetLeft
    const st = gsap.to(r, {
      x: () => -step() * (n - 1), ease: 'none',
      scrollTrigger: {
        trigger: root.current, start: 'top top', end: () => '+=' + window.innerHeight * 0.9 * (n - 1),
        pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (self) => { const i = Math.round(self.progress * (n - 1)); if (i !== curRef.current) go(i) },
      },
    }).scrollTrigger!
    jumpRef.current = (i: number) => {
      i = Math.max(0, Math.min(n - 1, i))
      const y = st.start + ((st.end - st.start) * i) / (n - 1)
      if (lenis) lenis.scrollTo(y, { duration: 1 }); else window.scrollTo(0, y)
    }
    return () => { jumpRef.current = null; revert() }
  }, { scope: root })

  /* static fallback: auto-advance while on screen */
  useEffect(() => {
    if (animated || reduceMotion) return
    const el = row.current
    if (!el) return
    let timer: number | undefined
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer)
      if (e.isIntersecting) timer = window.setInterval(() => go(curRef.current + 1), 6000)
    }, { threshold: 0.3 })
    io.observe(el)
    return () => { io.disconnect(); window.clearInterval(timer) }
  }, [go])

  const move = (d: number) => { if (jumpRef.current) jumpRef.current(curRef.current + d); else go(curRef.current + d) }

  const x0 = useRef<number | null>(null)
  const onTouchStart = (e: React.TouchEvent) => { x0.current = e.touches[0].clientX }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (x0.current === null || jumpRef.current) return
    const dx = e.changedTouches[0].clientX - x0.current
    x0.current = null
    if (Math.abs(dx) > 40) go(curRef.current + (dx < 0 ? 1 : -1))
  }

  return (
    <section className="testi light" id="testimonials" data-name="Testimonials" ref={root}>
      <div className="testi-head">
        <h2>What clients say</h2>
        {testimonialsAreSamples && <span className="sample">Sample content · replace with real quotes</span>}
      </div>
      <div className="testi-body">
        <div className="testi-side">
          <div className="testi-count"><span>{String(cur + 1).padStart(2, '0')}</span><small> / {String(n).padStart(2, '0')}</small></div>
          <div className="testi-nav">
            <button type="button" aria-label="Previous quote" onClick={() => move(-1)}>←</button>
            <button type="button" aria-label="Next quote" onClick={() => move(1)}>→</button>
          </div>
        </div>
        <div>
          <div className="slides" ref={row} aria-live="polite" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            {testimonials.map((t, i) => (
              <figure className={`slide${i === cur ? ' on' : ''}`} key={i}>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  {t.avatar ? <img className="avatar" src={t.avatar} alt="" /> : <span className="avatar" />}
                  <span><b>{t.name}</b><span className="cap mut">{t.role} · {t.project}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="testi-dots" aria-hidden="true">
            {testimonials.map((_, i) => <i key={i} className={i === cur ? 'on' : undefined} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
