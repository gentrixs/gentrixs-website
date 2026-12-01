import { useRef } from 'react'
import { about, hero, values } from '../content/home'
import { HeroField, heroSpin } from '../components/three/HeroField'
import { createIntro } from '../lib/intro'
import { animated, fillText, gsap, lenis, random, ScrollTrigger, splitText, useGSAP } from '../lib/motion'

/** Dark stage: hero + about + values share one sticky 3D background. */
export function Stage() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!animated) return
    const q = gsap.utils.selector(root)
    const heroLines = q('.hero .line-in') as HTMLElement[]
    const heroRest = q('.hero .links, .hero-bot')
    const reverts: Array<() => void> = []

    /* --- preloader, then hero intro --- */
    gsap.set(heroLines, { yPercent: 115 })
    gsap.set(heroRest, { y: 30, clipPath: 'inset(0 0 100% 0)' })
    gsap.set('#field', { opacity: 0 })
    const { tl, at } = createIntro()
    tl.to('#field', { opacity: 1, duration: 2.2, ease: 'power2.out' }, at)
      .to(heroLines, { yPercent: 0, stagger: 0.1, duration: 1.3 }, at + 0.3)
      .to(heroRest, { y: 0, clipPath: 'inset(0 0 0% 0)', stagger: 0.1 }, at + 0.5)

    /* hero: letters drift apart as you leave, the object speeds up and grows */
    const chars: HTMLElement[] = []
    heroLines.forEach((l) => { const s = splitText(l, 'ch'); chars.push(...s.items); reverts.push(s.revert) })
    gsap.to(chars, {
      x: () => random(-60, 60), y: () => random(-90, 10), opacity: 0, ease: 'none', stagger: { each: 0.02, from: 'random' },
      scrollTrigger: { trigger: '#home', start: 'top top', end: '55% top', scrub: 0.4 },
    })
    gsap.fromTo(heroRest, { opacity: 1 }, { opacity: 0, ease: 'none', scrollTrigger: { trigger: '#home', start: '25% top', end: '70% top', scrub: true } })
    gsap.fromTo('#field', { scale: 1 }, { scale: 1.5, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true } })
    ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom top', onUpdate: (s) => { heroSpin.boost = Math.min(0.05, Math.abs(s.getVelocity()) / 60000) } })
    gsap.to('.stage-bg', { opacity: 0.35, ease: 'none', scrollTrigger: { trigger: '#about', start: 'top 60%', end: 'top top', scrub: true } })

    /* about */
    reverts.push(fillText(document.getElementById('statement'), 'top 85%', 'bottom 55%'))
    gsap.from(q('.about-cols > *'), { y: 40, opacity: 0, stagger: 0.12, scrollTrigger: { trigger: q('.about-cols')[0], start: 'top 88%' } })

    /* values marquee, pushed by scroll velocity */
    const track = q('.mq-track')[0] as HTMLElement
    let x = 0, dir = -1, third = 0
    const measure = () => { third = track.scrollWidth / 3 }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    const tick = () => {
      const v = lenis ? lenis.velocity : 0
      if (v) dir = v > 0 ? -1 : 1
      x += dir * (1.4 + Math.min(Math.abs(v), 70) * 0.45)
      if (x <= -third) x += third
      if (x > 0) x -= third
      track.style.transform = `translate3d(${x}px,0,0)`
    }
    gsap.ticker.add(tick)

    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener('resize', measure)
      reverts.forEach((r) => r())
    }
  }, { scope: root })

  return (
    <div className="stage" ref={root}>
      {/* 3D SLOT 1: replace <HeroField /> with your real 3D scene. It stays pinned behind hero, about and values. */}
      <div className="stage-bg" id="hero3d" aria-hidden="true">
        <HeroField />
        <span className="slot-tag">3D placeholder · swap HeroField</span>
      </div>

      <div className="stage-body">
        <section className="hero" id="home" data-name="Home">
          <div>
            <h1 className="hero-title">
              {hero.lines.map((l) => <span className="line" key={l}><span className="line-in">{l}</span></span>)}
            </h1>
            <div className="links">
              <a className="ulink" href="#contact">Discuss your project</a>
              <a className="ulink" href="#products">See the products</a>
            </div>
          </div>
          <div className="hero-bot">
            <span />
            <p className="cap hero-hint">Move your cursor<br />the object follows.</p>
            <div className="hero-side">
              <div className="est">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><circle cx="12" cy="12" r="10" /><ellipse cx="12" cy="12" rx="4.5" ry="10" /><path d="M2 12h20" /></svg>
                <span className="cap">{hero.established[0]}<br />{hero.established[1]}</span>
              </div>
              <p>{hero.pitch}</p>
            </div>
          </div>
        </section>

        <section className="about" id="about" data-name="About">
          <div className="about-row">
            <span className="cap">About</span>
            <p className="statement" id="statement">{about.statement}</p>
          </div>
          <div className="about-cols">
            <p className="cap">{about.motto.map((m, i) => <span key={m}>{m}{i < about.motto.length - 1 && <br />}</span>)}</p>
            <div><p>{about.body}</p><a className="ulink" href="#process">How we work</a></div>
          </div>
        </section>

        <div className="values chapter" style={{ background: 'transparent' }}>
          <p className="cap">{values.top[0]}<br />{values.top[1]}</p>
          <div className="mq" aria-hidden="true">
            <div className="mq-track">
              {[0, 1, 2].flatMap((r) => values.words.map((w) => <span key={`${r}-${w}`}>{w}</span>))}
            </div>
          </div>
          <p className="cap foot">{values.foot}</p>
        </div>
      </div>
    </div>
  )
}
