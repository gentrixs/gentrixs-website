import { useRef } from 'react'
import { aboutValues } from '../../content/about'
import { animated, gsap, useGSAP } from '../../lib/motion'

/**
 * Title holds on the left while the value rows flip down onto the pile on the right, one at a time, as you scroll.
 */
export function AboutValues() {
  const root = useRef<HTMLElement>(null)
  const list = useRef<HTMLUListElement>(null)

  useGSAP(() => {
    if (!animated || !list.current) return
    const q = gsap.utils.selector(root)
    const rows = Array.from(list.current.children) as HTMLElement[]
    const n = rows.length
    /* each row hangs from its top edge almost edge-on (it reads as a grey slab under the pile),
       then flips down flat when its turn comes; the next row's slab shows up as soon as this one lands */
    const place = (progress: number) => {
      const p = progress * n
      rows.forEach((r, i) => {
        const k = gsap.utils.clamp(0, 1, p - i)
        const e = k * k * (3 - 2 * k)
        const show = i === 0 ? 1 : gsap.utils.clamp(0, 1, (p - (i - 0.3)) / 0.2)
        const shade = Math.round(205 + 50 * e)
        r.style.opacity = String(show)
        r.style.transform = `rotateX(${(1 - e) * -84}deg)`
        r.style.backgroundColor = `rgb(${shade},${shade},${shade + (e < 1 ? 2 : 0)})`
        r.style.setProperty('--ink', String(e * e))
      })
    }
    place(0)
    const st = gsap.to({}, { scrollTrigger: { trigger: list.current, start: 'top 82%', end: 'bottom 62%', scrub: 0.5, onUpdate: (s) => place(s.progress), onRefresh: (s) => place(s.progress) } })
    const h = q('h2')[0]
    gsap.from(h, { opacity: 0, filter: 'blur(10px)', duration: 1.1, scrollTrigger: { trigger: h, start: 'top 88%' } })
    gsap.from(q('.ab-values-sub'), { y: 18, opacity: 0, scrollTrigger: { trigger: q('.ab-values-sub')[0], start: 'top 88%' } })
    gsap.from(q('.ab-values-cap'), { opacity: 0, scrollTrigger: { trigger: list.current, start: 'bottom 66%' } })
    return () => {
      st.kill()
      rows.forEach((r) => { r.style.opacity = ''; r.style.transform = ''; r.style.backgroundColor = ''; r.style.removeProperty('--ink') })
    }
  }, { scope: root })

  return (
    <section className="ab-values light" ref={root} aria-labelledby="ab-values-h">
      <div className="ab-values-title"><h2 id="ab-values-h">{aboutValues.title}</h2></div>
      <div className="ab-values-main">
        <p className="ab-values-sub">{aboutValues.sub}</p>
        <div className="ab-pile">
          <ul className="ab-vals" ref={list}>
            {aboutValues.items.map((v) => (
              <li key={v.title}><h3>{v.title}</h3><p>{v.body}</p></li>
            ))}
          </ul>
        </div>
        <p className="cap ab-values-cap">{aboutValues.caption}</p>
      </div>
    </section>
  )
}
