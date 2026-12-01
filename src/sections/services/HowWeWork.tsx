import { useRef, useState } from 'react'
import { howWeWork } from '../../content/services'
import { animated, gsap, useGSAP } from '../../lib/motion'

/**
 * With motion: the section pins and the steps travel sideways, one at a time, as you scroll.
 * Without motion: the four steps sit in a simple grid.
 */
export function HowWeWork() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLElement>(null)
  const [cur, setCur] = useState(0)
  const curRef = useRef(0)
  const n = howWeWork.steps.length

  useGSAP(() => {
    if (!animated) return
    const t = track.current!
    const step = () => (t.children[1] as HTMLElement).offsetLeft - (t.children[0] as HTMLElement).offsetLeft
    gsap.to(t, {
      x: () => -step() * (n - 1), ease: 'none',
      scrollTrigger: {
        trigger: root.current, start: 'top top', end: () => '+=' + window.innerHeight * 0.9 * (n - 1),
        pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (self) => {
          gsap.set(bar.current, { scaleX: (1 + self.progress * (n - 1)) / n })
          const i = Math.round(self.progress * (n - 1))
          if (i !== curRef.current) { curRef.current = i; setCur(i) }
        },
      },
    })
    gsap.set(bar.current, { scaleX: 1 / n })
  }, { scope: root })

  return (
    <section className="sv-how light" id="how-we-work" ref={root}>
      <div className="sv-how-head">
        <div>
          <h2>{howWeWork.title}</h2>
          <p className="cap mut">{howWeWork.note}</p>
        </div>
        <p className="sv-how-count" aria-hidden="true"><b>{String(cur + 1).padStart(2, '0')}</b> / {String(n).padStart(2, '0')}</p>
      </div>
      <div className="sv-how-track" ref={track}>
        {howWeWork.steps.map((s, i) => (
          <article className={`sv-step${i === cur ? ' on' : ''}`} key={s.title}>
            <span className="num">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        ))}
      </div>
      <div className="sv-how-bar" aria-hidden="true"><i ref={bar} /></div>
    </section>
  )
}
