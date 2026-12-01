import { useRef, type CSSProperties } from 'react'
import { wordmarkMask } from '../../assets/brand/wordmark'
import { animated, gsap, useGSAP } from '../../lib/motion'

/** Striped wordmark + bottom bar. Place it as the last child of a page's closing dark section. */
export function Footer() {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!animated || !ref.current) return
    /* ends well before the page bottom, so the wordmark always reaches full brightness */
    gsap.from(ref.current, { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'clamp(top 78%)', scrub: 0.5 } })
  })

  return (
    <>
      <div className="stripes" ref={ref} role="img" aria-label="Gentrixs" style={{ '--wordmark-mask': wordmarkMask } as CSSProperties} />
      <div className="ftr-bot cap"><span>© {new Date().getFullYear()} Gentrixs</span><span>Privacy · Terms</span><span>AI agents · Micro SaaS · Automation</span></div>
    </>
  )
}
