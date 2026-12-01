import { useRef } from 'react'
import { ServiceBoard, ServiceShape } from '../components/ui/ServiceWiring'
import { serviceWords, services } from '../content/home'
import { animated, DESKTOP, gsap, MOBILE, random, splitText, useGSAP } from '../lib/motion'

/**
 * Desktop (pinned): light → dark, the words scatter, the centre chip draws itself, then each service is wired up
 * in turn: its traces run out from the chip, its shape draws inside the socket and its label appears.
 * Mobile / reduced motion: a simple list, each service with its own line-art shape.
 */
export function Services() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!animated) return
    const q = gsap.utils.selector(root)
    const mm = gsap.matchMedia()
    mm.add(DESKTOP, () => {
      const sec = root.current!
      const labels = q('.svw-item') as HTMLElement[]
      const splits = (q('.svcx-words .l') as HTMLElement[]).map((l) => splitText(l, 'ch'))
      const chars = splits.flatMap((s) => s.items)
      const hub = q('.svw-hub .wr'), sigs = q('.svw-sig'), dots = q('.svw-dot')
      const draw = { strokeDasharray: 1, strokeDashoffset: 1 }
      gsap.set(q('.svw-hub .wr:not([stroke-dasharray])'), draw)
      gsap.set(q('.svw-hub .wr[stroke-dasharray]'), { opacity: 0 })
      gsap.set(q('.svw-mark'), { opacity: 0 })
      gsap.set(q('.svw-node .wr:not([stroke-dasharray])'), draw)
      gsap.set(q('.svw-node .wr[stroke-dasharray]'), { opacity: 0 })
      gsap.set([...sigs, ...dots], { opacity: 0 })
      gsap.set(labels, { opacity: 0, y: 26 })

      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: sec, start: 'top top', end: '+=380%', pin: true, scrub: 0.6, anticipatePin: 1 } })
        .to(sec, { backgroundColor: '#040508', color: '#d8d8d8', duration: 1 }, 0)
        .to(chars, { x: () => random(-520, 520), y: () => random(-340, 340), rotation: () => random(-140, 140), scale: () => random(0.4, 2.4), opacity: 0, duration: 1.1, ease: 'power2.in', stagger: { each: 0.012, from: 'random' } }, 1)
        .to(q('.svw-hub .wr:not([stroke-dasharray])'), { strokeDashoffset: 0, duration: 0.9, stagger: 0.015, ease: 'power1.inOut' }, 1.5)
        .to(q('.svw-hub .wr[stroke-dasharray]'), { opacity: 1, duration: 0.5 }, 1.9)
        .to(q('.svw-mark'), { opacity: 1, duration: 0.5 }, 2)
      labels.forEach((label, i) => {
        const node = q(`.svw-node[data-i="${i}"]`)[0]
        const at = 2.6 + i * 0.85
        tl.to(node.querySelectorAll('.svw-traces .wr'), { strokeDashoffset: 0, duration: 0.55, stagger: 0.06, ease: 'power1.inOut' }, at)
          .to(node.querySelectorAll('.svw-dot'), { opacity: 1, duration: 0.1, stagger: 0.04 }, at + 0.5)
          .to(node.querySelectorAll('.svw-shape .wr:not([stroke-dasharray])'), { strokeDashoffset: 0, duration: 0.6, stagger: 0.025, ease: 'power1.out' }, at + 0.45)
          .to(node.querySelectorAll('.svw-shape .wr[stroke-dasharray]'), { opacity: 1, duration: 0.4 }, at + 0.6)
          .to(node.querySelector('.svw-sig'), { opacity: 1, duration: 0.2 }, at + 0.6)
          .to(label, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, at + 0.55)
      })
      tl.to({}, { duration: 0.7 })
      return () => {
        splits.forEach((s) => s.revert())
        gsap.set([sec, ...labels, ...hub, ...sigs, ...dots, ...q('.svw-node .wr'), ...q('.svw-mark')], { clearProps: 'all' })
      }
    })
    mm.add(MOBILE, () => {
      ;(q('.svw-item') as HTMLElement[]).forEach((item) => {
        const st = { trigger: item, start: 'top 86%' }
        gsap.fromTo(item.querySelectorAll('.wr'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, stagger: 0.04, ease: 'power2.out', scrollTrigger: st })
        gsap.from(item.querySelector('.svw-text'), { opacity: 0, y: 22, duration: 0.9, scrollTrigger: st })
      })
    })
  }, { scope: root })

  return (
    <section className="svcx light" id="services" data-name="Services" ref={root}>
      <p className="cap">Our services</p>
      <div className="svcx-words" aria-label={serviceWords.join(', ')}>
        {serviceWords.map((w) => <span className="l" key={w}>{w}</span>)}
      </div>
      {/* wiring board: centre chip + one line-art shape per service (components/ui/ServiceWiring.tsx) */}
      <div className="svw">
        <ServiceBoard />
        <ol className="svw-list">
          {services.map((s, i) => (
            <li className="svw-item" key={s.title}>
              <svg className="svw-ico" viewBox="-60 -60 120 120" aria-hidden="true"><ServiceShape kind={i} /></svg>
              <div className="svw-text">
                <span className="svw-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="svcx-foot">
        <p className="cap">✦ Different disciplines. One standard of craft.</p>
        <a className="ulink" href="/services">All services</a>
      </div>
    </section>
  )
}
