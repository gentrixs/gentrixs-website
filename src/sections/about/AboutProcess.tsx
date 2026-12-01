import { useRef } from 'react'
import { aboutProcess } from '../../content/about'
import { howWeWork } from '../../content/services'
import { animated, DESKTOP, gsap, MOBILE, useGSAP } from '../../lib/motion'

/**
 * Dark chapter. Desktop: the section pins and the steps arrive left to right, each one drawing its part of the line.
 * Mobile: steps sit in a column and reveal as they scroll in. Steps come from content/services.ts.
 */
export function AboutProcess() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!animated) return
    const q = gsap.utils.selector(root)
    const steps = q('.ab-step') as HTMLElement[]
    const mm = gsap.matchMedia()
    gsap.from(q('.ab-how-head > *, .ab-how-label'), { y: 26, opacity: 0, stagger: 0.08, scrollTrigger: { trigger: root.current, start: 'top 70%' } })

    mm.add(DESKTOP, () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + window.innerHeight * 0.5 * steps.length, pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true } })
      steps.forEach((s, i) => {
        const at = i
        tl.fromTo(s.querySelector('.ab-step-tick'), { opacity: 0 }, { opacity: 1, duration: 0.15 }, at)
          .fromTo(s.querySelector('.ab-step-line'), { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 0.9 }, at)
          .fromTo(s.querySelectorAll('.cap, h3'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.12, ease: 'power2.out' }, at)
          .fromTo(s.querySelector('p:not(.cap)'), { opacity: 0, filter: 'blur(6px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'none' }, at + 0.35)
          .fromTo(s.querySelector('.ab-step-end'), { opacity: 0 }, { opacity: 1, duration: 0.15 }, at + 0.85)
      })
      tl.to({}, { duration: 0.4 })
    })
    mm.add(MOBILE, () => {
      steps.forEach((s) => {
        gsap.from(s.querySelectorAll('.cap, h3, p:not(.cap)'), { y: 20, opacity: 0, stagger: 0.07, scrollTrigger: { trigger: s, start: 'top 84%' } })
        gsap.fromTo(s.querySelector('.ab-step-line'), { scaleX: 0 }, { scaleX: 1, duration: 1.4, scrollTrigger: { trigger: s, start: 'top 84%' } })
      })
    })
  }, { scope: root })

  return (
    <section className="ab-how" id="how-we-work" ref={root}>
      <p className="cap ab-how-label">{aboutProcess.label}</p>
      <div className="ab-how-in">
        <div className="ab-how-head">
          <h2>{howWeWork.title}</h2>
          <p className="ab-how-sub">{aboutProcess.sub[0]}<br />{aboutProcess.sub[1]}</p>
        </div>
        <ol className="ab-steps">
          {howWeWork.steps.map((s, i) => (
            <li className="ab-step" key={s.title}>
              <p className="cap mut">Step · {i + 1}</p>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <span className="ab-step-rail" aria-hidden="true"><b className="ab-step-tick">+</b><i className="ab-step-line" /><b className="ab-step-end">+</b></span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
