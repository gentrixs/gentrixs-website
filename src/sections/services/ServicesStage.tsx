import { useRef } from 'react'
import { OrbitField, orbit } from '../../components/three/OrbitField'
import { Marquee } from '../../components/ui/Marquee'
import { serviceDetails, servicesHero, servicesMarquee, servicesStatement } from '../../content/services'
import { createIntro } from '../../lib/intro'
import { animated, gsap, splitText, useGSAP } from '../../lib/motion'

/** Dark opening: title inside an orbit of objects, a statement that sharpens word by word, then the word band. */
export function ServicesStage() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!animated) return
    const q = gsap.utils.selector(root)
    const reverts: Array<() => void> = []

    /* entrance */
    const line = q('.sv-hero .line-in')
    const soft = q('.sv-hero .cap')
    gsap.set(line, { yPercent: 115 })
    gsap.set(soft, { opacity: 0, y: 14 })
    orbit.show = 0
    orbit.p = 0
    const { tl, at } = createIntro()
    tl.to(orbit, { show: 1, duration: 2, ease: 'power2.out' }, at)
      .to(line, { yPercent: 0, duration: 1.3 }, at + 0.3)
      .to(soft, { opacity: 1, y: 0, stagger: 0.12 }, at + 0.7)

    /* the orbit follows the scroll through the whole stage */
    gsap.to(orbit, { p: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 } })

    /* words come into focus in a loose order */
    const sharpen = (el: HTMLElement | undefined, start: string, end: string) => {
      if (!el) return
      const s = splitText(el, 'w')
      reverts.push(s.revert)
      gsap.fromTo(s.items, { opacity: 0, filter: 'blur(14px)' }, {
        opacity: 1, filter: 'blur(0px)', ease: 'none', stagger: { each: 0.12, from: 'random' },
        scrollTrigger: { trigger: el, start, end, scrub: 0.5 },
      })
    }
    sharpen(q('.sv-big')[0] as HTMLElement, 'top 92%', 'top 48%')
    gsap.from(q('.sv-state .links'), { opacity: 0, y: 20, scrollTrigger: { trigger: q('.sv-state .links')[0], start: 'top 88%' } })
    sharpen(q('.sv-mq .cap')[0] as HTMLElement, 'top 90%', 'top 62%')

    return () => { reverts.forEach((r) => r()); orbit.show = 1; orbit.p = 0 }
  }, { scope: root })

  return (
    <div className="sv-stage" ref={root}>
      {/* 3D SLOT: replace <OrbitField /> with the real orbiting objects. */}
      <div className="sv-bg" aria-hidden="true">
        <OrbitField />
        <span className="slot-tag">3D placeholder · swap OrbitField</span>
      </div>

      <div className="sv-body">
        <section className="sv-hero" data-name="Services">
          <div className="sv-hero-mid">
            <p className="cap">{servicesHero.kicker}</p>
            <h1><span className="line"><span className="line-in">{servicesHero.title}</span></span></h1>
          </div>
          <p className="cap sv-list">{serviceDetails.map((s) => <span key={s.slug}>{s.title}</span>)}</p>
        </section>

        <section className="sv-state">
          <p className="sv-big">{servicesStatement.text}</p>
          <div className="links">
            {servicesStatement.links.map((l) => <a className="ulink" href={l.href} key={l.href}>{l.label}</a>)}
          </div>
        </section>

        <section className="sv-mq">
          <Marquee words={servicesMarquee.words} />
          <p className="cap">{servicesMarquee.caption}</p>
        </section>
      </div>
    </div>
  )
}
