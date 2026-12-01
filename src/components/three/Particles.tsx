import { useEffect, useRef } from 'react'
import { WORDMARK_PATH, WORDMARK_VIEWBOX } from '../../assets/brand/wordmark'
import { reduceMotion } from '../../lib/motion'

/** Written by WorkStage: 0 = particles sit exactly on the G mark (hidden), 1 = fully dissolved into dust. */
export const dissolve = { p: 0 }

/**
 * The hero GENTRIXS wordmark broken into dots. As `dissolve.p` goes 0 → 1 the dots leave the mark's shape and drift
 * down into a slow field of dust that stays behind the project cards. Dots near the pointer move aside.
 * `anchorId` is the element that shows the solid mark; the dots start on its exact outline.
 * `focusSelector`: once dissolved, part of the dots gather round the matching element (the focused card)
 * as a dotted frame, and fine threads tie the nearby dust to its corners and edges.
 */
export function Particles({ anchorId, focusSelector }: { anchorId: string; focusSelector?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    let W = 0, H = 0, raf = 0, on = true
    let px = -9999, py = -9999
    const t0 = performance.now()

    /* sample points inside the GENTRIXS wordmark (0..1 of the mark's own box) */
    const [vx, vy, vw, vh] = WORDMARK_VIEWBOX.split(' ').map(Number)
    const SW = 520, SH = Math.round((SW * vh) / vw)
    const off = document.createElement('canvas')
    off.width = SW; off.height = SH
    const o = off.getContext('2d')!
    o.scale(SW / vw, SH / vh); o.translate(-vx, -vy)
    o.fill(new Path2D(WORDMARK_PATH), 'evenodd')
    const img = o.getImageData(0, 0, SW, SH).data
    const inside: Array<[number, number]> = []
    for (let y = 0; y < SH; y += 2) for (let x = 0; x < SW; x += 2) if (img[(y * SW + x) * 4 + 3] > 128) inside.push([x / SW, y / SH])

    const count = Math.min(inside.length, window.innerWidth < 700 ? 900 : 1700)
    const rnd = Math.random
    const dots = Array.from({ length: count }, () => {
      const h = inside[Math.floor(rnd() * inside.length)]
      return {
        hx: h[0], hy: h[1],                                   // home inside the mark
        dx: rnd(), dy: 0.08 + rnd() * 0.95,                    // dust position (viewport fractions)
        delay: rnd() * 0.45,                                   // when it starts to leave
        r: 0.7 + rnd() * 1.3, a: 0.35 + rnd() * 0.65,
        ph: rnd() * Math.PI * 2, sp: 0.15 + rnd() * 0.35,
        ox: 0, oy: 0,                                          // pointer push (springs back)
        ring: rnd() < 0.32, u: rnd(),                          // ring dots frame the focused card at perimeter position u
        x: 0, y: 0, init: false,                               // eased screen position
      }
    })
    const ringDots = dots.filter((d) => d.ring).sort((m, n) => m.u - n.u)
    const freeDots = dots.filter((d) => !d.ring)
    let frame = 0
    let links: Array<{ d: (typeof dots)[number]; i: number }> = []
    let focusA = 0                                               // fades the frame in and out

    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      W = cv!.clientWidth; H = cv!.clientHeight
      cv!.width = W * dpr; cv!.height = H * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function draw(now: number) {
      const t = (now - t0) / 1000
      ctx!.clearRect(0, 0, W, H)
      const p = dissolve.p
      if (p <= 0.002) return
      const a = document.getElementById(anchorId)?.getBoundingClientRect()
      const mx = a ? a.left : W / 2, my = a ? a.top : -H, mw = a ? a.width : 400, mh = a ? a.height : 94

      /* focused card (if any) */
      const fEl = focusSelector && p > 0.85 ? document.querySelector(focusSelector) : null
      const fr = fEl?.getBoundingClientRect()
      const hasFocus = !!fr && fr.bottom > 0 && fr.top < H
      focusA += ((hasFocus ? 1 : 0) - focusA) * 0.06
      const pad = 16
      const R = fr ? { l: fr.left - pad, t: fr.top - pad, w: fr.width + pad * 2, h: fr.height + pad * 2 } : null
      const perim = (u: number): [number, number] => {
        if (!R) return [0, 0]
        const P = 2 * (R.w + R.h); let q = u * P
        if (q < R.w) return [R.l + q, R.t]; q -= R.w
        if (q < R.h) return [R.l + R.w, R.t + q]; q -= R.h
        if (q < R.w) return [R.l + R.w - q, R.t + R.h]; q -= R.w
        return [R.l, R.t + R.h - q]
      }

      for (const d of dots) {
        const k = Math.min(1, Math.max(0, (p - d.delay) / (1 - d.delay * 0.9)))
        const e = k * k * (3 - 2 * k)
        const homeX = mx + d.hx * mw, homeY = my + d.hy * mh
        const driftX = Math.sin(t * d.sp + d.ph) * 18, driftY = Math.cos(t * d.sp * 0.8 + d.ph) * 14
        let tx = homeX + (d.dx * W + driftX - homeX) * e
        let ty = homeY + (d.dy * H + driftY - homeY) * e

        /* ring dots leave the dust and line up round the focused card */
        if (d.ring && hasFocus && R) {
          const [qx0, qy0] = perim((d.u + t * 0.008) % 1)
          tx = qx0 + Math.sin(t * 1.3 + d.ph) * 2.5
          ty = qy0 + Math.cos(t * 1.1 + d.ph) * 2.5
        }
        if (!d.init || p < 0.85) { d.x = tx; d.y = ty; d.init = true }
        else { const ease = d.ring ? 0.07 : 0.2; d.x += (tx - d.x) * ease; d.y += (ty - d.y) * ease }

        /* pointer pushes dots aside, then they ease back */
        const qx = d.x + d.ox - px, qy = d.y + d.oy - py, dist = Math.hypot(qx, qy)
        if (dist < 110 && dist > 0.1) { const f = (110 - dist) / 110; d.ox += (qx / dist) * f * 6; d.oy += (qy / dist) * f * 6 }
        d.ox *= 0.92; d.oy *= 0.92

        const onRing = d.ring && hasFocus
        const alpha = d.a * Math.min(1, p * 6) * (onRing ? 0.95 : 1 - 0.45 * e)
        const r = onRing ? 1.6 : d.r * (1 - 0.3 * e) + 0.4
        ctx!.fillStyle = `rgba(216,218,224,${alpha.toFixed(3)})`
        ctx!.fillRect(d.x + d.ox, d.y + d.oy, r, r)
      }

      if (focusA > 0.02 && R) {
        /* the frame: thread between neighbouring ring dots */
        ctx!.lineWidth = 1
        ctx!.strokeStyle = `rgba(216,218,224,${(0.32 * focusA).toFixed(3)})`
        ctx!.beginPath()
        for (let i = 0; i < ringDots.length; i++) {
          const m = ringDots[i], n = ringDots[(i + 1) % ringDots.length]
          const ax0 = m.x + m.ox, ay0 = m.y + m.oy, bx0 = n.x + n.ox, by0 = n.y + n.oy
          if (Math.hypot(bx0 - ax0, by0 - ay0) < 70) { ctx!.moveTo(ax0, ay0); ctx!.lineTo(bx0, by0) }
        }
        ctx!.stroke()

        /* threads: tie the closest dust dots to the card's corners and edge middles */
        const att: Array<[number, number]> = [
          [R.l, R.t], [R.l + R.w / 2, R.t], [R.l + R.w, R.t], [R.l + R.w, R.t + R.h / 2],
          [R.l + R.w, R.t + R.h], [R.l + R.w / 2, R.t + R.h], [R.l, R.t + R.h], [R.l, R.t + R.h / 2],
        ]
        if (frame++ % 12 === 0) {
          links = []
          att.forEach(([axp, ayp], i) => {
            freeDots
              .map((d) => ({ d, dd: Math.hypot(d.x - axp, d.y - ayp) }))
              .filter((o) => o.dd > 150 && o.dd < 620)
              .sort((m, n) => m.dd - n.dd)
              .slice(0, 2)
              .forEach((o) => links.push({ d: o.d, i }))
          })
        }
        for (const l of links) {
          const [axp, ayp] = att[l.i]
          const sx = l.d.x + l.d.ox, sy = l.d.y + l.d.oy
          const g = ctx!.createLinearGradient(sx, sy, axp, ayp)
          g.addColorStop(0, `rgba(216,218,224,${(0.08 * focusA).toFixed(3)})`)
          g.addColorStop(1, `rgba(216,218,224,${(0.5 * focusA).toFixed(3)})`)
          ctx!.strokeStyle = g
          ctx!.beginPath(); ctx!.moveTo(sx, sy)
          ctx!.quadraticCurveTo((sx + axp) / 2 + Math.sin(t * 0.6 + l.i) * 40, (sy + ayp) / 2 - 50, axp, ayp)
          ctx!.stroke()
        }
        /* small knots where the threads meet the card */
        ctx!.fillStyle = `rgba(235,237,242,${(0.85 * focusA).toFixed(3)})`
        att.forEach(([axp, ayp]) => { ctx!.beginPath(); ctx!.arc(axp, ayp, 2.2, 0, Math.PI * 2); ctx!.fill() })
      }
    }

    const loop = (now: number) => { if (on) draw(now); raf = requestAnimationFrame(loop) }
    const onMove = (e: PointerEvent) => { px = e.clientX; py = e.clientY }
    const onLeave = () => { px = py = -9999 }
    size()
    window.addEventListener('resize', size)
    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)
    let io: IntersectionObserver | undefined
    if (!reduceMotion) {
      io = new IntersectionObserver((en) => { on = en[0].isIntersecting })
      io.observe(cv)
      raf = requestAnimationFrame(loop)
    }
    return () => {
      cancelAnimationFrame(raf); io?.disconnect()
      window.removeEventListener('resize', size); window.removeEventListener('pointermove', onMove); document.removeEventListener('pointerleave', onLeave)
    }
  }, [anchorId, focusSelector])

  return <canvas ref={ref} />
}
