import { useRef } from 'react'
import { techStack } from '../../content/services'
import { animated, fillText, gsap, useGSAP } from '../../lib/motion'

/** Grid of the tools we build with, grouped by layer. Names only (no third-party logos). */
export function TechStack() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!animated) return
    const q = gsap.utils.selector(root)
    const revert = fillText(q('h2')[0] as HTMLElement)
    ;(q('.sv-tech-row') as HTMLElement[]).forEach((row) => {
      gsap.from(row.querySelectorAll('.cap, .sv-chip'), { y: 28, opacity: 0, stagger: 0.06, duration: 0.9, scrollTrigger: { trigger: row, start: 'top 88%' } })
    })
    return revert
  }, { scope: root })

  let n = 0
  return (
    <section className="sv-tech" id="tech-stack" ref={root}>
      <div className="sv-tech-head">
        <h2>{techStack.title}</h2>
        <p>{techStack.note}</p>
      </div>
      {techStack.groups.map((g) => (
        <div className="sv-tech-row" key={g.label}>
          <p className="cap">{g.label}</p>
          <ul className="sv-tech-items">
            {g.items.map((item) => <li className="sv-chip" data-big key={item}><small>{String(++n).padStart(2, '0')}</small>{item}</li>)}
          </ul>
        </div>
      ))}
    </section>
  )
}
