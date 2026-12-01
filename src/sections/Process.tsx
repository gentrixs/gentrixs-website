import { useRef, type CSSProperties } from 'react'
import { steps } from '../content/home'
import { animated, fillText, gsap, useGSAP } from '../lib/motion'

/** Sticky stack: each step card settles back as the next one slides over it. */
export function Process() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!animated) return
    const q = gsap.utils.selector(root)
    const revert = fillText(q('h2')[0] as HTMLElement)
    const cards = q('.step') as HTMLElement[]
    cards.forEach((s, i) => {
      if (i === cards.length - 1) return
      gsap.fromTo(s.querySelector('.step-in'), { scale: 1, filter: 'brightness(1)' }, { scale: 0.92 + i * 0.02, filter: 'brightness(.8)', ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true } })
    })
    return revert
  }, { scope: root })

  return (
    <section className="proc light" id="process" data-name="Process" ref={root}>
      <div className="proc-head">
        <h2>How a project runs</h2>
        <p className="cap">Four steps. A working prototype comes before the big build.</p>
      </div>
      <div className="stack">
        {steps.map((s, i) => (
          <div className="step" style={{ '--n': i } as CSSProperties} key={s.title}>
            <div className="step-in">
              <img className="step-bg" src={import.meta.env.BASE_URL + s.image.replace(/^\//, '')} alt="" width={1600} height={720} loading="lazy" decoding="async" />
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <div className="step-txt">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
