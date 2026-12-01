import { useRef } from 'react'
import { LabShot } from '../../components/ui/LabShot'
import { serviceDetails } from '../../content/services'
import { animated, DESKTOP, gsap, useGSAP } from '../../lib/motion'

/**
 * One row per service. Desktop: the media panel sticks while the copy scrolls; as the row ends,
 * the media holds still and the next row's panel slides over it. Mobile: media, then copy, stacked.
 */
export function ServiceRows() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!animated) return
    const rows = gsap.utils.toArray<HTMLElement>('.sv-row', root.current)

    rows.forEach((row) => {
      const copy = row.querySelector('.sv-copy')!
      const list = row.querySelector('.sv-caps')!
      gsap.from(row.querySelectorAll('.sv-media .cap, .sv-media .shot'), { y: 40, opacity: 0, scale: 0.94, stagger: 0.1, scrollTrigger: { trigger: row, start: 'top 62%' } })
      gsap.from(copy.querySelectorAll('h2, .sv-copy > p'), { y: 36, opacity: 0, stagger: 0.1, scrollTrigger: { trigger: copy.querySelector('h2'), start: 'top 86%' } })
      gsap.from(list.querySelectorAll('.sv-caps-h, li'), { opacity: 0, y: 14, stagger: 0.07, duration: 0.8, scrollTrigger: { trigger: list, start: 'top 88%' } })
      gsap.fromTo(list.querySelectorAll('li i'), { scaleX: 0 }, { scaleX: 1, ease: 'none', stagger: 0.18, scrollTrigger: { trigger: list, start: 'top 84%', end: 'top 34%', scrub: 0.5 } })
    })

    gsap.matchMedia().add(DESKTOP, () => {
      rows.forEach((row) => {
        /* counter-move the media while its panel leaves, so it looks covered rather than scrolled away */
        gsap.fromTo(row.querySelector('.sv-media-in'), { y: 0 }, { y: () => window.innerHeight, ease: 'none', scrollTrigger: { trigger: row, start: 'bottom bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } })
      })
    })
  }, { scope: root })

  return (
    <div className="sv-rows light" ref={root}>
      {serviceDetails.map((s) => (
        <section className="sv-row" id={s.slug} key={s.slug}>
          <div className={`sv-media${s.tone === 'ink' ? ' ink' : ''}`}>
            <div className="sv-media-in">
              <p className="cap">{s.caption}</p>
              <LabShot index={s.shot} src={s.media} />
            </div>
          </div>
          <div className="sv-copy">
            <h2>{s.title}</h2>
            <p>{s.body}</p>
            <div className="sv-caps">
              <p className="cap sv-caps-h">What is included</p>
              <ul>{s.capabilities.map((c) => <li key={c}>{c}<i aria-hidden="true" /></li>)}</ul>
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}
