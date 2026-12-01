import { useEffect, useRef } from 'react'
import { reduceMotion } from '../../lib/motion'

/** Extra spin added while the user scrolls fast (written by Stage.tsx). */
export const heroSpin = { boost: 0 }

/**
 * 3D SLOT 1 — placeholder: a rotating shard cluster drawn on a 2D canvas.
 * Swap this component for your Three.js / React Three Fiber / Spline scene.
 * Keep id="field" on the root element: Stage.tsx fades it in and scales it on scroll.
 */
export function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    let W = 0, H = 0, rot = 0, on = true, tx = 0, ty = 0, mx = 0, my = 0, raf = 0
    const rnd = (a: number, b: number) => a + Math.random() * (b - a)
    const shards = Array.from({ length: 9 }, (_, i) => ({
      a: (i / 9) * Math.PI * 2, tilt: rnd(-0.9, 0.9), len: rnd(1.1, 2.2), w: rnd(0.16, 0.34), off: rnd(0.15, 0.5), lum: rnd(0.25, 1),
    }))
    const dust = Array.from({ length: 90 }, () => [rnd(-5, 5), rnd(-3, 3), rnd(-4, 4), rnd(0.4, 1.6)])

    const proj = (x: number, y: number, z: number, ca: number, sa: number, cb: number, sb: number, R: number, ox: number, oy: number) => {
      const X = x * ca - z * sa
      let Z = x * sa + z * ca
      const Y = y * cb - Z * sb
      Z = y * sb + Z * cb
      const k = 6 / (6 + Z)
      return [ox + X * R * k, oy + Y * R * k, Z]
    }

    function draw() {
      ctx!.clearRect(0, 0, W, H)
      const ox = W * 0.5, oy = H * 0.5, R = Math.min(W, H) * 0.2
      mx += (tx - mx) * 0.05; my += (ty - my) * 0.05
      const ay = rot + mx * 1.1, ax = 0.35 + my * 0.7
      const ca = Math.cos(ay), sa = Math.sin(ay), cb = Math.cos(ax), sb = Math.sin(ax)
      const g = ctx!.createRadialGradient(ox, oy, 0, ox, oy, R * 4)
      g.addColorStop(0, 'rgba(120,126,140,.13)'); g.addColorStop(1, 'rgba(120,126,140,0)')
      ctx!.fillStyle = g; ctx!.fillRect(0, 0, W, H)
      for (const q of dust) {
        const pd = proj(q[0], q[1], q[2], ca, sa, cb, sb, R, ox, oy)
        ctx!.fillStyle = `rgba(216,216,216,${0.1 + 0.12 * Number(pd[2] < 0)})`
        ctx!.fillRect(pd[0], pd[1], q[3], q[3])
      }
      const faces = shards.map((s) => {
        const c = Math.cos(s.a), n = Math.sin(s.a), t = s.tilt
        const p0 = [c * s.off, t * 0.3, n * s.off], p1 = [c * (s.off + s.len), t * s.len, n * (s.off + s.len)]
        const px = -n * s.w, pz = c * s.w
        const pts = [
          [p0[0] - px, p0[1] - s.w, p0[2] - pz], [p0[0] + px, p0[1] + s.w, p0[2] + pz],
          [p1[0] + px, p1[1] + s.w, p1[2] + pz], [p1[0] - px, p1[1] - s.w, p1[2] - pz],
        ].map((p) => proj(p[0], p[1], p[2], ca, sa, cb, sb, R, ox, oy))
        const facing = Math.abs(Math.cos(s.a - ay + 0.6))
        return { pts, z: (pts[0][2] + pts[2][2]) / 2, l: Math.pow(facing, 6) * s.lum }
      })
      faces.sort((a, b) => b.z - a.z)
      for (const f of faces) {
        const p = f.pts
        const gr = ctx!.createLinearGradient(p[0][0], p[0][1], p[2][0], p[2][1])
        const v = Math.round(26 + f.l * 215)
        gr.addColorStop(0, `rgba(${v},${v},${v + 6},.96)`); gr.addColorStop(1, 'rgba(14,15,19,.96)')
        ctx!.beginPath(); ctx!.moveTo(p[0][0], p[0][1])
        for (let k = 1; k < 4; k++) ctx!.lineTo(p[k][0], p[k][1])
        ctx!.closePath(); ctx!.fillStyle = gr; ctx!.fill()
        ctx!.strokeStyle = 'rgba(216,216,216,.10)'; ctx!.lineWidth = 1; ctx!.stroke()
      }
    }

    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      W = cv!.clientWidth; H = cv!.clientHeight
      cv!.width = W * dpr; cv!.height = H * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }
    const loop = () => { if (on) { rot += 0.003 + heroSpin.boost; draw() } raf = requestAnimationFrame(loop) }
    const onMove = (e: PointerEvent) => { tx = e.clientX / window.innerWidth - 0.5; ty = e.clientY / window.innerHeight - 0.5 }

    size()
    window.addEventListener('resize', size)
    window.addEventListener('pointermove', onMove)
    let io: IntersectionObserver | undefined
    if (!reduceMotion) {
      io = new IntersectionObserver((en) => { on = en[0].isIntersecting })
      io.observe(cv)
      loop()
    }
    return () => {
      cancelAnimationFrame(raf)
      io?.disconnect()
      window.removeEventListener('resize', size)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas id="field" ref={ref} />
}
