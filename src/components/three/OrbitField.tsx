import { useEffect, useRef } from 'react'
import { reduceMotion } from '../../lib/motion'
import { drawGlassIcon } from './glassIcons'

/** Scroll state written by ServicesStage: p = progress through the dark stage (0..1), show = fade-in (0..1). */
export const orbit = { p: 0, show: 1 }

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
/** three-point curve: value at p=0, p=.5, p=1 */
const curve = (p: number, a: number, b: number, c: number) => {
  const s = (t: number) => t * t * (3 - 2 * t)
  return p < 0.5 ? lerp(a, b, s(p * 2)) : lerp(b, c, s((p - 0.5) * 2))
}

/**
 * 3D SLOT (services) — placeholder: six AI icons (neural network, chip, assistant bot, AI spark, voice chat,
 * automation flow) each on a glass tile with a faked 3D turn (2D canvas), circling on an orbit.
 * Hero: wide ring around the title. Statement: they drift to the edges. Marquee: they line up in one row above the words.
 * Swap for a real Three.js / Spline scene and read `orbit.p` for the same three phases.
 */
export function OrbitField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    let W = 0, H = 0, raf = 0, on = true
    const N = 6
    const t0 = performance.now()

    function draw(now: number) {
      const t = (now - t0) / 1000
      const p = Math.min(1, Math.max(0, orbit.p))
      ctx!.clearRect(0, 0, W, H)
      if (orbit.show <= 0.001) return
      const small = W < 700
      const RX = W * curve(p, small ? 0.46 : 0.4, small ? 0.52 : 0.47, small ? 0.52 : 0.47)
      const RY = H * curve(p, small ? 0.3 : 0.27, 0.38, 0.38)
      const cx = W / 2, cy = H * 0.5
      /* row layout for the word-band phase: six tiles side by side, clear of the text below */
      const rowT = Math.min(1, Math.max(0, (p - 0.5) / 0.3)), row = rowT * rowT * (3 - 2 * rowT)
      const gapX = Math.min(W * 0.15, 190), rowR = gapX * 0.36, rowY = H * (small ? 0.2 : 0.22)
      const base = Math.min(W, H) * (small ? 0.062 : 0.08)

      const lines = orbit.show * Math.max(0, 1 - p * 3.2)      // orbit rings fade once you leave the hero
      if (lines > 0.01) {
        ctx!.lineWidth = 1
        ;[[1, 1, 0], [0.84, 1.22, 0.05]].forEach(([sx, sy, rot]) => {
          ctx!.strokeStyle = `rgba(216,216,216,${0.09 * lines})`
          ctx!.beginPath(); ctx!.ellipse(cx, cy, RX * sx, RY * sy, rot, 0, Math.PI * 2); ctx!.stroke()
        })
      }

      const items = Array.from({ length: N }, (_, i) => {
        const a = (i / N) * Math.PI * 2 + t * 0.1 + p * 2.6
        return { i, a, depth: (Math.sin(a) + 1) / 2 }
      }).sort((m, n) => m.depth - n.depth)

      for (const { i, a, depth } of items) {
        /* third phase: leave the orbit and line up in one row above the word band */
        const d = depth + (1 - depth) * row
        const x = lerp(cx + Math.cos(a) * RX, cx + (i - (N - 1) / 2) * gapX, row)
        const y = lerp(cy + Math.sin(a) * RY, rowY, row)
        const R = lerp(base * (0.8 + 0.5 * depth) * curve(p, 1, 1.12, 1.12), rowR, row)   // half-size of the glass tile
        const al = orbit.show * (0.35 + 0.65 * d)
        /* fake 3D: the tile turns about its vertical axis and leans, its edge is extruded on the far side */
        const ang = Math.sin(t * 0.45 + i * 1.7 + p * 4) * (0.9 - 0.5 * row)
        drawGlassIcon(ctx!, { kind: i, x, y, R, t, i, al, ang, blur: !small && d < 0.4 ? (0.4 - d) * 7 : 0 })
      }
    }

    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      W = cv!.clientWidth; H = cv!.clientHeight
      cv!.width = W * dpr; cv!.height = H * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(performance.now())
    }
    const loop = (now: number) => { if (on) draw(now); raf = requestAnimationFrame(loop) }

    size()
    window.addEventListener('resize', size)
    let io: IntersectionObserver | undefined
    if (!reduceMotion) {
      io = new IntersectionObserver((en) => { on = en[0].isIntersecting })
      io.observe(cv)
      raf = requestAnimationFrame(loop)
    }
    return () => { cancelAnimationFrame(raf); io?.disconnect(); window.removeEventListener('resize', size) }
  }, [])

  return <canvas ref={ref} />
}
