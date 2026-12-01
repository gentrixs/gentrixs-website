import { useRef, type CSSProperties } from 'react'
import { animated, gsap, useGSAP } from '../../lib/motion'

/** Chapter wipe: eight bars grow from the bottom up as the block scrolls through. */
export function Blinds({ from, to }: { from: 'ink' | 'plate'; to: 'ink' | 'plate' }) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!animated || !ref.current) return
    gsap.fromTo(ref.current.children, { scaleY: 0 }, {
      scaleY: 1, ease: 'none', stagger: { each: 0.14, from: 'end' },
      scrollTrigger: { trigger: ref.current, start: 'top 95%', end: 'bottom 70%', scrub: true },
    })
  })

  return (
    <div className="blinds" ref={ref} aria-hidden="true" style={{ '--from': `var(--${from})`, '--to': `var(--${to})` } as CSSProperties}>
      {Array.from({ length: 8 }, (_, k) => <i key={k} style={{ '--k': k } as CSSProperties} />)}
    </div>
  )
}
