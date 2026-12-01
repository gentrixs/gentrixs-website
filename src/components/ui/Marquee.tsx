import { useRef } from 'react'
import { animated, gsap, lenis, useGSAP } from '../../lib/motion'

/** Big looping word band (.mq styles). Drifts on its own and is pushed by scroll speed and direction. */
export function Marquee({ words }: { words: string[] }) {
  const track = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const el = track.current
    if (!animated || !el) return
    let x = 0, dir = -1, third = 0
    const measure = () => { third = el.scrollWidth / 3 }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    const tick = () => {
      const v = lenis ? lenis.velocity : 0
      if (v) dir = v > 0 ? -1 : 1
      x += dir * (1.4 + Math.min(Math.abs(v), 70) * 0.45)
      if (x <= -third) x += third
      if (x > 0) x -= third
      el.style.transform = `translate3d(${x}px,0,0)`
    }
    gsap.ticker.add(tick)
    return () => { gsap.ticker.remove(tick); window.removeEventListener('resize', measure) }
  })

  return (
    <div className="mq" aria-hidden="true">
      <div className="mq-track" ref={track}>
        {[0, 1, 2].flatMap((r) => words.map((w) => <span key={`${r}-${w}`}>{w}</span>))}
      </div>
    </div>
  )
}
