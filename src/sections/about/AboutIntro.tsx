import { useRef } from 'react'
import { aboutIntro } from '../../content/about'
import { animated, fillText, gsap, useGSAP } from '../../lib/motion'

/** Who we are: one statement, then a hairline that draws in from the left. */
export function AboutIntro() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!animated) return
    const q = gsap.utils.selector(root)
    const revert = fillText(q('.ab-statement')[0] as HTMLElement, 'top 85%', 'top 45%')
    ;(q('.ab-rule') as HTMLElement[]).forEach((r) => {
      gsap.from(r.querySelector('i'), { scaleX: 0, duration: 1.6, scrollTrigger: { trigger: r, start: 'top 92%' } })
      gsap.from(r.querySelector('b'), { opacity: 0, rotate: -90, duration: 1, delay: 0.5, scrollTrigger: { trigger: r, start: 'top 92%' } })
    })
    return revert
  }, { scope: root })

  return (
    <section className="ab-intro light" ref={root}>
      <div className="ab-intro-top">
        <p className="cap mut">{aboutIntro.label}</p>
        <p className="ab-statement">{aboutIntro.statement}</p>
      </div>
      <div className="ab-rule" aria-hidden="true"><i /><b>+</b></div>
    </section>
  )
}
