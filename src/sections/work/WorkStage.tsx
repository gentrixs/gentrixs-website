import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import { WORDMARK_PATH, WORDMARK_VIEWBOX } from '../../assets/brand/wordmark'
import { dissolve, Particles } from '../../components/three/Particles'
import { LabShot } from '../../components/ui/LabShot'
import { workHero, workItems } from '../../content/work'
import { createIntro } from '../../lib/intro'
import { animated, DESKTOP, gsap, ScrollTrigger, useGSAP } from '../../lib/motion'

/* desktop column for each card, in order: left, right, left, centre, right, left … */
const POS = ['l', 'r', 'l', 'c', 'r', 'l', 'c']
const Wordmark3D = lazy(() => import('../../components/three/Wordmark3D'))

/** Shown while the 3D model loads, and instead of it when WebGL is not available. */
function FlatWordmark() {
  return (
    <svg className="wk-flat" viewBox={WORDMARK_VIEWBOX}>
      <defs>
        <linearGradient id="wkChrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbfcfd" /><stop offset=".45" stopColor="#8d939b" />
          <stop offset=".55" stopColor="#3a3e45" /><stop offset=".8" stopColor="#e9ecef" /><stop offset="1" stopColor="#80868f" />
        </linearGradient>
      </defs>
      <path fillRule="evenodd" fill="url(#wkChrome)" d={WORDMARK_PATH} />
    </svg>
  )
}

/**
 * Hero (3D mark + title) and the project list share one dark stage with a dust field behind.
 * Scroll: the mark breaks into dots that drift down as dust; cards bend up from below as they enter.
 */
export function WorkStage() {
  const root = useRef<HTMLDivElement>(null)
  const [failed3d, setFailed3d] = useState(false)
  const onFail = useCallback(() => setFailed3d(true), [])

  useGSAP(() => {
    if (!animated) { dissolve.p = 1; return }
    const q = gsap.utils.selector(root)

    /* entrance */
    const line = q('.wk-hero .line-in')
    gsap.set(line, { yPercent: 115 })
    gsap.set(q('.wk-sub'), { opacity: 0, y: 14 })
    gsap.set(q('.wk-mark'), { opacity: 0, scale: 0.85, y: 30 })
    dissolve.p = 0
    const { tl, at } = createIntro()
    tl.to(q('.wk-mark'), { opacity: 1, scale: 1, y: 0, duration: 1.8, ease: 'expo.out' }, at)
      .to(line, { yPercent: 0, duration: 1.3 }, at + 0.25)
      .to(q('.wk-sub'), { opacity: 1, y: 0 }, at + 0.6)

    /* leaving the hero: the solid mark hands over to its dots, which break apart and drift down as dust */
    gsap.timeline({ scrollTrigger: { trigger: q('.wk-hero')[0], start: 'top top', end: 'bottom 20%', scrub: 0.6 } })
      .to(dissolve, { p: 1, ease: 'none' }, 0)
      .to(q('.wk-mark'), { opacity: 0, duration: 0.12, ease: 'none' }, 0.02)
      .to(q('.wk-title'), { y: 90, ease: 'none' }, 0)

    /* cards: bend up from below on the way in, tip back slightly on the way out */
    ;(q('.wk-item') as HTMLElement[]).forEach((item) => {
      const media = item.querySelector('.wk-media')
      gsap.fromTo(media, { rotationX: 34, scale: 0.86, y: 80, transformPerspective: 1100, transformOrigin: '50% 100%' }, {
        rotationX: 0, scale: 1, y: 0, ease: 'none',
        scrollTrigger: { trigger: item, start: 'top bottom', end: 'top 42%', scrub: 0.5 },
      })
      gsap.fromTo(media, { rotationX: 0 }, {
        rotationX: -12, ease: 'none', immediateRender: false,
        scrollTrigger: { trigger: item, start: 'bottom 35%', end: 'bottom top', scrub: 0.5 },
      })
      /* the card nearest the middle of the screen is in focus: full strength, others dim */
      ScrollTrigger.create({ trigger: item, start: 'top 58%', end: 'bottom 42%', toggleClass: 'is-focus' })
      gsap.from(item.querySelectorAll('.wk-info h2, .wk-info p'), { y: 22, opacity: 0, stagger: 0.08, duration: 0.9, scrollTrigger: { trigger: item.querySelector('.wk-info'), start: 'top 92%' } })
    })

    /* desktop only: the zig-zag columns drift a little sideways while scrolling */
    gsap.matchMedia().add(DESKTOP, () => {
      ;(q('.wk-item') as HTMLElement[]).forEach((item, i) => {
        const dir = POS[i % POS.length] === 'r' ? -1 : 1
        gsap.fromTo(item, { x: -dir * 30 }, { x: dir * 30, ease: 'none', scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    })

    return () => { dissolve.p = 0 }
  }, { scope: root })

  return (
    <div className="wk-stage" ref={root}>
      <div className="wk-bg" aria-hidden="true"><Particles anchorId="wkMark" focusSelector=".wk-item.is-focus .wk-media" /></div>

      <div className="wk-body">
        <section className="wk-hero" data-name="Work">
          <div className="wk-title">
            {/* 3D wordmark (Three.js). Keep id="wkMark" and data-fit: the particles start on this box. */}
            <div className="wk-mark" id="wkMark" data-fit aria-hidden="true">
              {failed3d ? <FlatWordmark /> : (
                <Suspense fallback={<FlatWordmark />}>
                  <Wordmark3D onFail={onFail} />
                </Suspense>
              )}
            </div>
            <h1><span className="line"><span className="line-in">{workHero.title}</span></span></h1>
            <p className="wk-sub">{workHero.sub}</p>
          </div>
        </section>

        <section className="wk-list" aria-label="Projects">
          {workItems.map((w, i) => {
            const pos = POS[i % POS.length], prev = i ? POS[(i - 1) % POS.length] : ''
            /* only tuck a card up under the previous one when they sit in opposite columns, so they never overlap */
            const tuck = (pos === 'l' && prev === 'r') || (pos === 'r' && prev === 'l')
            return (
            <article className={`wk-item wk-${pos}${tuck ? ' wk-tuck' : ''}`} key={w.slug} data-big>
              <a className="wk-media" href={w.href} aria-label={w.name}>
                <LabShot index={w.shot} src={w.media} />
                {w.sample && <span className="sample">Sample · replace</span>}
              </a>
              <div className="wk-info">
                <h2>{w.name}</h2>
                <p>{w.summary}</p>
                <a className="ulink" href={w.href}>Explore project</a>
              </div>
            </article>
            )
          })}
        </section>
      </div>
    </div>
  )
}
