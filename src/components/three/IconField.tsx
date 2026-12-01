import { useEffect, useRef } from 'react'
import { reduceMotion } from '../../lib/motion'
import { drawGlassIcon } from './glassIcons'

/** Written by the Contact page: 0 = icons in place, 1 = pushed out to the sides and faded. */
export const iconField = { out: 0, show: 1 }

/* home positions (fractions of the canvas), three on each side, kept clear of the centre wordmark and the headline (on phones: above and below it) */
const DESK: Array<[number, number, number]> = [[0.13, 0.2, 1.05], [0.17, 0.42, 0.8], [0.1, 0.62, 0.92], [0.87, 0.18, 0.95], [0.83, 0.41, 0.82], [0.9, 0.62, 1.08]]
const MOB: Array<[number, number, number]> = [[0.15, 0.15, 0.9], [0.12, 0.58, 0.8], [0.34, 0.64, 0.65], [0.85, 0.15, 0.85], [0.88, 0.58, 0.95], [0.66, 0.64, 0.72]]

/** The six glass AI icons from the Services page, floating to the left and right of the Contact hero wordmark. */
export function IconField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    let W = 0, H = 0, raf = 0, on = true
    let px = 0, py = 0, mx = 0, my = 0
    const t0 = performance.now()

    function draw(now: number) {
      const t = (now - t0) / 1000
      ctx!.clearRect(0, 0, W, H)
      const show = iconField.show
      if (show <= 0.01) return
      mx += (px - mx) * 0.05; my += (py - my) * 0.05
      const small = W < 700
      const spots = small ? MOB : DESK
      const base = Math.min(W, H) * (small ? 0.075 : 0.068)
      const out = iconField.out
      spots.forEach(([fx, fy, depth], i) => {
        const dir = fx < 0.5 ? -1 : 1
        const m = reduceMotion ? 0 : 1
        const x = fx * W + Math.sin(t * 0.35 + i * 1.9) * 10 * m + mx * 26 * depth + dir * out * W * 0.25
        const y = fy * H + Math.sin(t * 0.6 + i * 1.3) * 12 * m + my * 18 * depth - out * H * 0.08
        const R = base * depth
        const al = show * (1 - out) * (0.55 + 0.45 * depth)
        const ang = (Math.sin(t * 0.45 + i * 1.7) * 0.8 + mx * 0.6) * (m || 0.4)
        drawGlassIcon(ctx!, { kind: i, x, y, R, t, i, al, ang, blur: depth < 0.85 && !small ? (0.85 - depth) * 8 : 0, tone: 'light' })
      })
    }

    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      W = cv!.clientWidth; H = cv!.clientHeight
      cv!.width = W * dpr; cv!.height = H * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(performance.now())
    }
    const loop = (now: number) => { if (on) draw(now); raf = requestAnimationFrame(loop) }
    const onMove = (e: PointerEvent) => { px = e.clientX / window.innerWidth - 0.5; py = e.clientY / window.innerHeight - 0.5 }
    size()
    window.addEventListener('resize', size)
    window.addEventListener('pointermove', onMove)
    const io = new IntersectionObserver((en) => { on = en[0].isIntersecting })
    io.observe(cv)
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', size); window.removeEventListener('pointermove', onMove) }
  }, [])

  return <canvas ref={ref} className="ct-icons" aria-hidden="true" />
}
