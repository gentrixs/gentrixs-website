import { useRef } from 'react'
import { facts, products } from '../content/home'
import { Placeholder } from '../components/ui/Placeholder'
import { animated, fillText, gsap, useGSAP } from '../lib/motion'

export function Facts() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!animated) return
    const q = gsap.utils.selector(root)
    const revert = fillText(q('h2')[0] as HTMLElement)
    gsap.from(q('.fcard'), {
      rotationX: 58, rotationY: -34, rotationZ: 8, y: 160, opacity: 0, ease: 'none', stagger: 0.14, transformOrigin: '50% 100%',
      scrollTrigger: { trigger: q('.fcards')[0], start: 'top 96%', end: 'top 38%', scrub: 0.6 },
    })
    gsap.from(q('.lineup span'), { y: 30, opacity: 0, stagger: 0.08, scrollTrigger: { trigger: q('.lineup')[0], start: 'top 92%' } })
    return revert
  }, { scope: root })

  return (
    <section className="facts light" data-name="Numbers" ref={root}>
      <h2>Key numbers</h2>
      <p className="cap sub">A snapshot of the studio so far</p>
      <div className="fcards">
        {facts.map((f) => f.kind === 'disc' ? (
          <div className="fcard pale" key={f.caption}>
            <span className="cap">{f.caption}</span>
            <div className="disc"><b>{f.value}</b></div>
            <span className="cap" style={{ opacity: 0.6, maxWidth: '20ch' }}>{f.note}</span>
          </div>
        ) : (
          <div className="fcard" key={f.caption}>
            {f.src
              ? <img src={f.src} alt="" className="ph" style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
              : <Placeholder hue={f.hue} label="Placeholder image" />}
            <div className="row" style={{ marginTop: 'auto' }}>
              <span className="cap" style={{ maxWidth: '14ch', opacity: 0.8 }}>{f.note}</span>
              <b>{f.value}{f.suffix && <sup>{f.suffix}</sup>}</b>
            </div>
          </div>
        ))}
      </div>
      <p className="cap">In the lineup</p>
      <div className="lineup">{products.map((p) => <span key={p.slug}>{p.name}</span>)}</div>
    </section>
  )
}
