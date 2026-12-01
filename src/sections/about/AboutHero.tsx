import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import { Marquee } from '../../components/ui/Marquee'
import { headField } from '../../components/three/headState'
import { aboutHero } from '../../content/about'
import { createIntro } from '../../lib/intro'
import { animated, gsap, useGSAP } from '../../lib/motion'

const AiHead3D = lazy(() => import('../../components/three/AiHead3D'))

/** Flat stand-in when WebGL is not available. */
function FlatHead() {
  return (
    <svg className="ab-flat" viewBox="0 0 200 220" aria-hidden="true">
      <defs>
        <linearGradient id="abChrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3f4f6" /><stop offset=".5" stopColor="#7d838c" /><stop offset="1" stopColor="#2b2f36" />
        </linearGradient>
      </defs>
      <rect x="97" y="6" width="6" height="26" fill="#2b2f36" /><circle cx="100" cy="8" r="7" fill="url(#abChrome)" />
      <rect x="22" y="30" width="156" height="136" rx="46" fill="url(#abChrome)" />
      <rect x="38" y="62" width="124" height="54" rx="24" fill="#06070a" />
      <rect x="68" y="76" width="11" height="26" rx="5.5" fill="#fff" /><rect x="121" y="76" width="11" height="26" rx="5.5" fill="#fff" />
      <rect x="6" y="80" width="18" height="40" rx="6" fill="#2b2f36" /><rect x="176" y="80" width="18" height="40" rx="6" fill="#2b2f36" />
      <rect x="74" y="166" width="52" height="30" fill="#2b2f36" /><rect x="10" y="190" width="180" height="60" rx="30" fill="url(#abChrome)" />
    </svg>
  )
}

/**
 * Light hero: statement on top, the strip-cut assistant head below it, big words crossing its shoulders.
 * The head stays fixed; the pointer drags its strips sideways and they ease back.
 */
export function AboutHero() {
  const root = useRef<HTMLElement>(null)
  const [failed3d, setFailed3d] = useState(false)
  const onFail = useCallback(() => setFailed3d(true), [])

  useGSAP(() => {
    if (!animated) return
    const q = gsap.utils.selector(root)
    gsap.set(q('h1 .line-in'), { yPercent: 115, opacity: 0 })   // phones wrap the lines inline, where only the fade applies
    gsap.set(q('.ab-cap'), { opacity: 0, y: 12 })
    gsap.set(q('.ab-mq'), { opacity: 0 })
    headField.intro = 1; headField.scroll = 0
    const { tl, at } = createIntro()
    tl.to(q('h1 .line-in'), { yPercent: 0, opacity: 1, duration: 1.3, stagger: 0.09 }, at)
      .to(headField, { intro: 0, duration: 1.9, ease: 'expo.out' }, at + 0.15)
      .to(q('.ab-cap'), { opacity: 1, y: 0, stagger: 0.1 }, at + 0.8)
      .to(q('.ab-mq'), { opacity: 1, duration: 1 }, at + 0.8)

    /* the head drifts down a little slower than the page, and its strips loosen as it leaves */
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 } })
      .to(q('.ab-obj'), { yPercent: 9, ease: 'none', duration: 1 }, 0)
      .to(headField, { scroll: 1, ease: 'power1.in', duration: 0.5 }, 0.5)
    return () => { headField.intro = 0; headField.scroll = 0 }
  }, { scope: root })

  return (
    <section className="ab-hero light" data-name="About" ref={root}>
      <div className="ab-head">
        <h1>{aboutHero.title.map((l) => <span className="line" key={l}><span className="line-in">{l}</span>{' '}</span>)}</h1>
        <p className="cap ab-cap ab-cap-top">{aboutHero.capTop[0]}<br />{aboutHero.capTop[1]}</p>
      </div>
      {/* 3D: chrome assistant head cut into strips (Three.js). Swap AiHead3D for any other object; keep it inside .ab-obj. */}
      <div className="ab-obj">
        {failed3d ? <FlatHead /> : <Suspense fallback={null}><AiHead3D onFail={onFail} /></Suspense>}
      </div>
      <p className="cap ab-cap ab-cap-left">{aboutHero.capLeft.map((l) => <span key={l}>{l}<br /></span>)}</p>
      <p className="cap ab-cap ab-cap-right">{aboutHero.capRight.map((l) => <span key={l}>{l}<br /></span>)}</p>
      <div className="ab-mq"><Marquee words={aboutHero.words} /></div>
    </section>
  )
}
