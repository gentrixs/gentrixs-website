/* Six AI icons (neural network, chip, assistant bot, AI spark, voice chat, automation flow) on glass tiles,
   drawn on a 2D canvas with a faked 3D turn. Shared by the Services orbit and the Contact hero. */

export type GlassTone = 'dark' | 'light' // background the tile sits on

const rr = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, rad: number) => {
  ctx.beginPath()
  ctx.moveTo(x + rad, y); ctx.arcTo(x + w, y, x + w, y + h, rad); ctx.arcTo(x + w, y + h, x, y + h, rad)
  ctx.arcTo(x, y + h, x, y, rad); ctx.arcTo(x, y, x + w, y, rad); ctx.closePath()
}
const dot = (ctx: CanvasRenderingContext2D, x: number, y: number, rad: number) => { ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill() }
const seg = (ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke() }

/** Six AI icons as line art; `glint` (0..8) picks the part that lights up. */
function shape(ctx: CanvasRenderingContext2D, kind: number, r: number, ink: (a: number) => string, glint: number) {
  ctx.lineWidth = Math.max(1.2, r * 0.07)
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'
  const dim = ink(0.5), mid = ink(0.75), hot = ink(1)
  if (kind === 0) {                          // neural network
    const layers = [[-0.85, [-0.6, 0, 0.6]], [0, [-0.9, -0.3, 0.3, 0.9]], [0.85, [-0.6, 0, 0.6]]] as const
    ctx.strokeStyle = ink(0.28); ctx.lineWidth = Math.max(1, r * 0.035)
    for (let l = 0; l < 2; l++) for (const y1 of layers[l][1]) for (const y2 of layers[l + 1][1]) seg(ctx, layers[l][0] * r, y1 * r, layers[l + 1][0] * r, y2 * r)
    let n = 0
    for (const [x, ys] of layers) for (const y of ys) { ctx.fillStyle = n++ === glint ? hot : mid; dot(ctx, x * r, y * r, r * 0.11) }
  } else if (kind === 1) {                   // processor chip
    ctx.strokeStyle = mid; rr(ctx, -0.62 * r, -0.62 * r, 1.24 * r, 1.24 * r, r * 0.14); ctx.stroke()
    ctx.fillStyle = ink(glint % 3 === 0 ? 0.9 : 0.35); rr(ctx, -0.26 * r, -0.26 * r, 0.52 * r, 0.52 * r, r * 0.06); ctx.fill()
    for (let k = 0; k < 3; k++) {
      const o = (k - 1) * 0.36 * r
      ctx.strokeStyle = k === glint % 3 ? hot : dim
      seg(ctx, o, -0.62 * r, o, -0.95 * r); seg(ctx, o, 0.62 * r, o, 0.95 * r); seg(ctx, -0.62 * r, o, -0.95 * r, o); seg(ctx, 0.62 * r, o, 0.95 * r, o)
    }
  } else if (kind === 2) {                   // assistant bot
    ctx.strokeStyle = mid; rr(ctx, -0.8 * r, -0.45 * r, 1.6 * r, 1.2 * r, r * 0.26); ctx.stroke()
    seg(ctx, 0, -0.45 * r, 0, -0.8 * r); ctx.fillStyle = glint < 3 ? hot : mid; dot(ctx, 0, -0.9 * r, r * 0.1)
    ctx.strokeStyle = dim; seg(ctx, -0.95 * r, 0, -0.95 * r, 0.3 * r); seg(ctx, 0.95 * r, 0, 0.95 * r, 0.3 * r)
    ctx.fillStyle = glint % 4 === 0 ? dim : hot; dot(ctx, -0.33 * r, 0.02 * r, r * 0.13); dot(ctx, 0.33 * r, 0.02 * r, r * 0.13)
    ctx.strokeStyle = mid; seg(ctx, -0.2 * r, 0.42 * r, 0.2 * r, 0.42 * r)
  } else if (kind === 3) {                   // AI spark
    const star = (cx: number, cy: number, s: number) => {
      ctx.beginPath(); ctx.moveTo(cx, cy - s)
      ctx.quadraticCurveTo(cx, cy, cx + s, cy); ctx.quadraticCurveTo(cx, cy, cx, cy + s)
      ctx.quadraticCurveTo(cx, cy, cx - s, cy); ctx.quadraticCurveTo(cx, cy, cx, cy - s); ctx.closePath()
    }
    ctx.fillStyle = ink(0.55 + 0.45 * Math.abs(Math.sin(glint * 0.7))); star(-0.12 * r, 0.1 * r, 0.9 * r); ctx.fill()
    ctx.fillStyle = glint % 2 ? hot : dim; star(0.68 * r, -0.62 * r, 0.34 * r); ctx.fill()
  } else if (kind === 4) {                   // voice / chat
    ctx.strokeStyle = mid
    ctx.beginPath()
    ctx.moveTo(-0.6 * r, -0.7 * r); ctx.arcTo(0.9 * r, -0.7 * r, 0.9 * r, 0.45 * r, r * 0.25); ctx.arcTo(0.9 * r, 0.45 * r, -0.9 * r, 0.45 * r, r * 0.25)
    ctx.lineTo(-0.35 * r, 0.45 * r); ctx.lineTo(-0.7 * r, 0.85 * r); ctx.lineTo(-0.68 * r, 0.45 * r)
    ctx.arcTo(-0.9 * r, 0.45 * r, -0.9 * r, -0.7 * r, r * 0.25); ctx.arcTo(-0.9 * r, -0.7 * r, 0.9 * r, -0.7 * r, r * 0.25)
    ctx.closePath(); ctx.stroke()
    const bars = [0.25, 0.55, 0.85, 0.45, 0.7, 0.3]
    bars.forEach((h, k) => { const hh = h * (0.6 + 0.4 * Math.abs(Math.sin(glint + k))) * 0.42 * r; ctx.strokeStyle = k === glint % 6 ? hot : mid; seg(ctx, (-0.5 + k * 0.2) * r, -0.12 * r - hh, (-0.5 + k * 0.2) * r, -0.12 * r + hh) })
  } else {                                   // automation flow
    const box = (x: number, y: number, on: boolean) => { ctx.strokeStyle = on ? hot : mid; rr(ctx, (x - 0.26) * r, (y - 0.2) * r, 0.52 * r, 0.4 * r, r * 0.08); ctx.stroke(); if (on) { ctx.fillStyle = ink(0.35); ctx.fill() } }
    ctx.strokeStyle = dim
    ctx.beginPath(); ctx.moveTo(-0.44 * r, 0); ctx.lineTo(-0.05 * r, 0); ctx.lineTo(-0.05 * r, -0.6 * r); ctx.lineTo(0.38 * r, -0.6 * r); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(-0.05 * r, 0); ctx.lineTo(-0.05 * r, 0.6 * r); ctx.lineTo(0.38 * r, 0.6 * r); ctx.stroke()
    seg(ctx, -0.05 * r, 0, 0.38 * r, 0)
    const step = glint % 4
    box(-0.7, 0, step === 0); box(0.64, -0.6, step === 1); box(0.64, 0, step === 2); box(0.64, 0.6, step === 3)
  }
}

type Tile = {
  kind: number // 0..5
  x: number; y: number
  R: number // half-size of the tile
  t: number // seconds
  i: number // seed for phase offsets
  al: number // 0..1 overall opacity
  ang: number // turn about the vertical axis (radians, about -1..1)
  blur?: number // px, for far tiles
  tone?: GlassTone
}

/** One glass tile with its icon. */
export function drawGlassIcon(ctx: CanvasRenderingContext2D, { kind, x, y, R, t, i, al, ang, blur = 0, tone = 'dark' }: Tile) {
  const light = tone === 'light'
  const turn = Math.cos(ang) * 0.35 + 0.65, lean = Math.sin(ang) * 0.22
  const side = Math.sin(ang) >= 0 ? 1 : -1
  const thick = R * 0.16 * Math.abs(Math.sin(ang)) + R * 0.05
  const rad = R * 0.3
  const a = (v: number) => (v * al).toFixed(3)

  ctx.save()
  if (blur > 0.2) ctx.filter = `blur(${blur.toFixed(1)}px)`
  ctx.translate(x, y)
  ctx.rotate(Math.sin(t * 0.3 + i) * 0.12)
  ctx.transform(turn, lean, 0, 1, 0, 0)

  /* edge (thickness) */
  for (let k = 6; k >= 1; k--) {
    ctx.fillStyle = light ? `rgba(70,76,88,${a(0.07)})` : `rgba(150,158,172,${a(0.05)})`
    rr(ctx, -R - (side * thick * k) / 6 / turn, -R + (thick * 0.35 * k) / 6, 2 * R, 2 * R, rad); ctx.fill()
  }
  /* glass body */
  const body = ctx.createLinearGradient(-R, -R, R, R)
  if (light) {
    body.addColorStop(0, `rgba(255,255,255,${a(0.78)})`)
    body.addColorStop(0.5, `rgba(226,230,236,${a(0.42)})`)
    body.addColorStop(1, `rgba(255,255,255,${a(0.62)})`)
    ctx.shadowColor = `rgba(20,24,32,${a(0.18)})`; ctx.shadowBlur = R * 0.8; ctx.shadowOffsetY = R * 0.25
  } else {
    body.addColorStop(0, `rgba(255,255,255,${a(0.26)})`)
    body.addColorStop(0.45, `rgba(190,198,214,${a(0.08)})`)
    body.addColorStop(1, `rgba(255,255,255,${a(0.14)})`)
    ctx.shadowColor = `rgba(190,205,235,${a(0.28)})`; ctx.shadowBlur = R * 0.7
  }
  ctx.fillStyle = body; rr(ctx, -R, -R, 2 * R, 2 * R, rad); ctx.fill()
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0
  /* inner light + moving sheen, clipped to the tile */
  ctx.save(); rr(ctx, -R, -R, 2 * R, 2 * R, rad); ctx.clip()
  const glow = ctx.createRadialGradient(-R * 0.5, -R * 0.7, 0, -R * 0.5, -R * 0.7, R * 1.6)
  glow.addColorStop(0, `rgba(255,255,255,${a(light ? 0.6 : 0.22)})`); glow.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = glow; ctx.fillRect(-R, -R, 2 * R, 2 * R)
  const sx = (((t * 0.22 + i * 0.37) % 1.6) - 0.3) * 4 * R - 2 * R
  const sheen = ctx.createLinearGradient(sx, 0, sx + R * 0.9, 0)
  sheen.addColorStop(0, 'rgba(255,255,255,0)'); sheen.addColorStop(0.5, `rgba(255,255,255,${a(light ? 0.55 : 0.2)})`); sheen.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.save(); ctx.transform(1, 0, -0.5, 1, 0, 0); ctx.fillStyle = sheen; ctx.fillRect(-4 * R, -R, 8 * R, 2 * R); ctx.restore()
  ctx.restore()
  /* rim: light catches the top-left and bottom-right edges */
  const rim = ctx.createLinearGradient(-R, -R, R, R)
  rim.addColorStop(0, `rgba(255,255,255,${a(0.95)})`)
  rim.addColorStop(0.5, light ? `rgba(120,126,138,${a(0.35)})` : `rgba(255,255,255,${a(0.1)})`)
  rim.addColorStop(1, `rgba(255,255,255,${a(light ? 0.9 : 0.5)})`)
  ctx.strokeStyle = rim; ctx.lineWidth = Math.max(1, R * 0.03); rr(ctx, -R, -R, 2 * R, 2 * R, rad); ctx.stroke()
  /* the icon */
  const glint = Math.floor((t * 1.6 + i * 2) % 9)
  if (light) {
    shape(ctx, kind, R * 0.56, (k) => `rgba(22,24,29,${Math.min(1, al * (0.35 + k * 0.65)).toFixed(3)})`, glint)
  } else {
    ctx.shadowColor = `rgba(255,255,255,${a(0.55)})`; ctx.shadowBlur = R * 0.22
    shape(ctx, kind, R * 0.56, (k) => `rgba(255,255,255,${Math.min(1, al * k).toFixed(3)})`, glint)
  }
  ctx.restore()
}
