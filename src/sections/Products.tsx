import { useRef } from 'react'
import { products } from '../content/home'
import { Placeholder } from '../components/ui/Placeholder'
import { animated, DESKTOP, fillText, gsap, useGSAP } from '../lib/motion'

/** Desktop: pinned, cards travel sideways with scroll. Mobile: a swipe row. */
export function Products() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!animated) return
    const q = gsap.utils.selector(root)
    const revert = fillText(q('h2')[0] as HTMLElement, 'top 80%', 'top 30%')

    gsap.matchMedia().add(DESKTOP, () => {
      const t = track.current!
      const dist = () => Math.max(0, t.scrollWidth - window.innerWidth)
      const tween = gsap.to(t, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), pin: q('.work-pin')[0], scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
      })
      ;(q('.card') as HTMLElement[]).forEach((c, i) => {   /* each card rises into place as it slides in from the right */
        if (!i) return
        gsap.fromTo(c, { y: () => window.innerHeight * 0.2 }, { y: 0, ease: 'power1.out', scrollTrigger: { trigger: c, containerAnimation: tween, start: 'left 108%', end: 'left 52%', scrub: true } })
      })
      ;(q('.card-media .ph') as HTMLElement[]).forEach((ph) => {
        gsap.fromTo(ph, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: ph.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } })
      })
    })
    return revert
  }, { scope: root })

  return (
    <section className="work light" id="products" data-name="Products" ref={root}>
      <div className="work-pin">
        <div className="work-track" ref={track}>
          <div className="work-intro">
            <h2>Selected products &amp; experiments</h2>
            <a className="ulink" href="#contact">Ask for a demo</a>
            <p className="cap mut swipe">Swipe for products →</p>
          </div>
          {products.map((p) => (
            <article className="card" data-big key={p.slug}>
              <div className="card-media"><Placeholder hue={p.hue} src={p.image} alt={p.name} label="Placeholder · product shot 1600×1100" /></div>
              <div className="card-info">
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <a className="ulink" href={p.href}>Explore product</a>
              </div>
            </article>
          ))}
          <div className="work-end">
            <p>More agents and tools are on the bench. Want to see what fits your team?</p>
            <a className="ulink" href="#contact">Talk to us</a>
          </div>
        </div>
      </div>
    </section>
  )
}
