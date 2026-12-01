import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { reduceMotion } from '../../lib/motion'
import { headField } from './headState'
import { chrome, createMetalStage } from './metal'

/**
 * About hero object: a chrome assistant head, drawn as horizontal strips like a blind.
 * Three.js renders the head off screen; a 2D canvas copies it strip by strip, so each strip can slide
 * on its own (dragged sideways by the pointer, on entrance, and as the hero scrolls away).
 * The head itself stays fixed; only the eyes follow the pointer.
 * Loaded lazily (Three.js is heavy). Calls onFail if WebGL is not available.
 */
export default function AiHead3D({ onFail }: { onFail?: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const stage = createMetalStage()
    if (!stage) { onFail?.(); return }
    const { renderer, scene } = stage
    renderer.setPixelRatio(1)
    const gl = renderer.domElement                      // never attached: it is only the source for the strips

    /* ---- the head ---- */
    const made: Array<{ dispose: () => void }> = []
    const keep = <T extends { dispose: () => void }>(x: T) => { made.push(x); return x }
    const metal = keep(chrome()); metal.roughness = 0.2
    const dark = keep(new THREE.MeshPhysicalMaterial({ color: 0x1b1e24, metalness: 1, roughness: 0.32, clearcoat: 0.6, envMapIntensity: 1.2 }))
    const glass = keep(new THREE.MeshPhysicalMaterial({ color: 0x05060a, metalness: 0.5, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.6 }))
    const light = keep(new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }))
    const add = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, parent: THREE.Object3D = head) => {
      const mesh = new THREE.Mesh(keep(g), m); mesh.position.set(x, y, z); parent.add(mesh); return mesh
    }
    const body = new THREE.Group(); scene.add(body)
    const head = new THREE.Group(); head.position.y = 0.75; body.add(head)

    add(new RoundedBoxGeometry(3.1, 2.7, 2.6, 10, 0.9), metal)                                   // skull
    add(new RoundedBoxGeometry(2.56, 1.08, 0.6, 8, 0.46), glass, 0, 0.16, 1.08)                   // visor
    const eyes = new THREE.Group(); eyes.position.set(0, 0.16, 1.4); head.add(eyes)
    const eyeGeo = new THREE.CapsuleGeometry(0.115, 0.26, 8, 20)
    const eyeL = add(eyeGeo, light, -0.52, 0, 0, eyes), eyeR = add(eyeGeo, light, 0.52, 0, 0, eyes)
    /* soft glow behind each eye (reads on the dark visor) */
    const gc = document.createElement('canvas'); gc.width = gc.height = 128
    const g2 = gc.getContext('2d')!
    const rad = g2.createRadialGradient(64, 64, 0, 64, 64, 64)
    rad.addColorStop(0, 'rgba(255,255,255,.75)'); rad.addColorStop(0.35, 'rgba(210,225,255,.22)'); rad.addColorStop(1, 'rgba(210,225,255,0)')
    g2.fillStyle = rad; g2.fillRect(0, 0, 128, 128)
    const glowTex = keep(new THREE.CanvasTexture(gc))
    const glowMat = keep(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }))
    ;[-0.52, 0.52].forEach((x) => { const s = new THREE.Sprite(glowMat); s.scale.set(1.25, 1.25, 1); s.position.set(x, 0, -0.02); eyes.add(s) })

    const ear = new THREE.CylinderGeometry(0.46, 0.46, 0.34, 48), earCap = new THREE.CylinderGeometry(0.26, 0.26, 0.1, 40)
    ;[-1, 1].forEach((s) => {
      add(ear, dark, s * 1.62, 0.1, 0).rotation.z = Math.PI / 2
      add(earCap, metal, s * 1.82, 0.1, 0).rotation.z = Math.PI / 2
    })
    add(new THREE.CylinderGeometry(0.045, 0.045, 0.5, 16), dark, 0, 1.58, 0)                      // antenna
    add(new THREE.SphereGeometry(0.13, 24, 16), metal, 0, 1.9, 0)
    const slit = new RoundedBoxGeometry(0.2, 0.05, 0.06, 2, 0.02)
    ;[-0.3, 0, 0.3].forEach((x) => add(slit, glass, x, -0.82, 1.3))                               // speaker slits
    add(new THREE.CylinderGeometry(0.58, 0.74, 0.9, 48), dark, 0, -1.02, 0, body)                 // neck
    add(new THREE.TorusGeometry(0.7, 0.07, 12, 48), metal, 0, -1.22, 0, body).rotation.x = Math.PI / 2
    add(new RoundedBoxGeometry(5.6, 2.2, 2.4, 10, 1.05), metal, 0, -2.5, -0.1, body)              // shoulders

    const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-0.8, 1.2, 1.4); scene.add(key)
    const rim = new THREE.DirectionalLight(0xcfdcff, 1.6); rim.position.set(1.2, 0.2, -0.8); scene.add(rim)
    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100)

    /* ---- strips ---- */
    let W = 0, H = 0, dpr = 1, n = 0, sh = 0, raf = 0, on = true
    let off = new Float32Array(0), push = new Float32Array(0)   // push: how far the pointer has dragged each strip
    let lastX = -1, dragX = 0
    let shade: CanvasPattern | null = null
    let px = -1, py = -1, lookX = 0, lookY = 0
    const t0 = performance.now()

    function size() {
      W = cv!.clientWidth; H = cv!.clientHeight
      if (!W || !H) return
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      cv!.width = Math.round(W * dpr); cv!.height = Math.round(H * dpr)
      renderer.setSize(cv!.width, cv!.height, false)
      camera.aspect = W / H
      /* frame 6.4 units of height, or the full shoulder width on narrow canvases */
      const fitH = 6.4, fitW = 6.2
      const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
      camera.position.set(0, -0.35, Math.max(fitH / (2 * tan), fitW / (2 * tan * camera.aspect)))
      camera.lookAt(0, -0.35, 0)
      camera.updateProjectionMatrix()
      n = Math.max(24, Math.round(H / (W < 600 ? 9 : 12)))
      sh = Math.max(3, Math.round(cv!.height / n)); n = Math.ceil(cv!.height / sh)   // whole-pixel strips keep the hairlines aligned
      off = new Float32Array(n); push = new Float32Array(n)
      /* one hairline per strip, no shading: a light and a dark pixel row so it reads on bright and dark metal */
      const ph = Math.max(3, Math.round(sh)), lw = Math.max(1, Math.round(dpr))
      const pc = document.createElement('canvas'); pc.width = 4; pc.height = ph
      const pg = pc.getContext('2d')!
      pg.fillStyle = 'rgba(255,255,255,.34)'; pg.fillRect(0, 0, 4, lw)
      pg.fillStyle = 'rgba(0,0,0,.3)'; pg.fillRect(0, ph - lw, 4, lw)
      shade = ctx!.createPattern(pc, 'repeat')
      draw(performance.now(), true)
    }

    function draw(now: number, snap = false) {
      if (!W || !H) return
      const t = (now - t0) / 1000
      const m = reduceMotion ? 0 : 1
      /* eyes follow the pointer a little and blink now and then; the head does not move */
      const tx = px < 0 ? 0 : (px / W - 0.5) * 2, ty = py < 0 ? 0 : (py / H - 0.4) * 2
      lookX += (tx - lookX) * 0.08; lookY += (ty - lookY) * 0.08
      eyes.position.x = THREE.MathUtils.clamp(lookX, -1, 1) * 0.3 * m
      eyes.position.y = 0.16 - THREE.MathUtils.clamp(lookY, -1, 1) * 0.12 * m
      const blink = m && (t % 4.6) > 4.45 ? 0.12 : 1
      eyeL.scale.y = eyeR.scale.y = blink
      key.position.x = -0.8 + Math.sin(t * 0.4) * 0.7 * m
      renderer.render(scene, camera)

      const intro = headField.intro, sc = headField.scroll
      ctx!.setTransform(1, 0, 0, 1, 0, 0)
      ctx!.clearRect(0, 0, cv!.width, cv!.height)
      ctx!.globalAlpha = Math.max(0, 1 - intro * 1.1)
      const reach = H * 0.09
      const drag = dragX; dragX = 0
      for (let i = 0; i < n; i++) {
        const cy = ((i + 0.5) / n) * H
        const side = i % 2 ? 1 : -1
        if (drag && px >= 0) push[i] = THREE.MathUtils.clamp(push[i] + drag * Math.exp(-(((cy - py) / reach) ** 2)), -W * 0.22, W * 0.22)
        push[i] *= 0.955                                  // strips ease back once the pointer lets go
        const target =
          push[i] * m +
          Math.sin(t * 0.9 + i * 0.42) * 2.2 * m +
          side * intro * W * 0.55 +
          Math.sin(i * 0.7 + sc * 5) * sc * W * 0.05
        off[i] = snap ? target : off[i] + (target - off[i]) * 0.14
        const sy = i * sh, h = sh
        ctx!.drawImage(gl, 0, sy, cv!.width, h, off[i] * dpr, sy, cv!.width, h)   // no gap between strips: the hairlines below mark them
      }
      if (shade) {
        ctx!.globalAlpha = 1
        ctx!.globalCompositeOperation = 'source-atop'
        ctx!.fillStyle = shade
        ctx!.fillRect(0, 0, cv!.width, cv!.height)
        ctx!.globalCompositeOperation = 'source-over'
      }
    }

    const loop = (now: number) => { raf = requestAnimationFrame(loop); if (on) draw(now) }
    const onMove = (e: PointerEvent) => {
      const r = cv!.getBoundingClientRect()
      const x = e.clientX - r.left, y = e.clientY - r.top
      if (x < -r.width * 0.3 || x > r.width * 1.3 || y < 0 || y > r.height) { px = py = lastX = -1; return }
      if (lastX >= 0) dragX += (x - lastX) * 0.9
      px = x; py = y; lastX = x
    }
    const ro = new ResizeObserver(size); ro.observe(cv)
    const io = new IntersectionObserver((en) => { on = en[0].isIntersecting }); io.observe(cv)
    window.addEventListener('pointermove', onMove)
    size()
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      window.removeEventListener('pointermove', onMove)
      made.forEach((x) => x.dispose()); stage.dispose()
    }
  }, [onFail])

  return <canvas ref={ref} className="ab-3d" aria-hidden="true" />
}
