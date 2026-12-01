import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { WORDMARK_PATH } from '../../assets/brand/wordmark'
import { reduceMotion } from '../../lib/motion'
import { chrome, createMetalStage, extrudePath } from './metal'

/**
 * The Gentrixs wordmark as real 3D: the logo path extruded with a bevel, polished metal material,
 * lit by a studio environment map so reflections move as it turns.
 * It fills its parent; the text is sized to the closest [data-fit] ancestor's width,
 * so the particle hand-off lines up with what you see.
 * `still` keeps the wordmark fixed in place (no turning, no pointer lean); only the light sweeps across it.
 * Loaded lazily (Three.js is heavy). Calls onFail if WebGL is not available.
 */
export default function Wordmark3D({ onFail, still = false }: { onFail?: () => void; still?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    if (!host) return
    const stage = createMetalStage()
    if (!stage) { onFail?.(); return }
    const { renderer, scene } = stage
    host.appendChild(renderer.domElement)

    const geo = extrudePath(WORDMARK_PATH, 260)
    const bb = geo.boundingBox!
    const textW = bb.max.x - bb.min.x
    const mat = chrome()
    const mesh = new THREE.Mesh(geo, mat)
    const group = new THREE.Group()
    group.add(mesh)
    scene.add(group)

    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-0.6, 1, 1.2); scene.add(key)
    const rim = new THREE.DirectionalLight(0xbfd2ff, 1.4); rim.position.set(1, -0.4, -0.6); scene.add(rim)

    const camera = new THREE.PerspectiveCamera(26, 1, 10, 100000)
    const fitBox = host.closest<HTMLElement>('[data-fit]')

    function size() {
      const w = host!.clientWidth, h = host!.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = w / h
      /* place the camera so the text spans exactly the [data-fit] box width */
      const target = fitBox ? fitBox.clientWidth : w * 0.6
      const visibleW = (textW * w) / target
      camera.position.set(0, 0, visibleW / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect))
      camera.updateProjectionMatrix()
    }
    size()
    const ro = new ResizeObserver(size)
    ro.observe(host)

    let px = 0, py = 0, raf = 0, on = true
    const onMove = (e: PointerEvent) => { px = e.clientX / window.innerWidth - 0.5; py = e.clientY / window.innerHeight - 0.5 }
    window.addEventListener('pointermove', onMove)
    const io = new IntersectionObserver((en) => { on = en[0].isIntersecting })
    io.observe(host)

    const t0 = performance.now()
    let ry = 0, rx = 0
    function frame(now: number) {
      raf = requestAnimationFrame(frame)
      if (!on) return
      const t = (now - t0) / 1000
      if (still) {
        group.rotation.set(0.04, 0, 0)
      } else {
        const sway = reduceMotion ? 0 : Math.sin(t * 0.55) * 0.32
        ry += (sway + px * 0.5 - ry) * 0.05
        rx += (py * 0.35 + 0.06 - rx) * 0.05
        group.rotation.set(rx, ry, 0)
      }
      key.position.x = -0.6 + Math.sin(t * 0.4) * 0.8          // moving key light keeps the highlights alive
      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      window.removeEventListener('pointermove', onMove)
      geo.dispose(); mat.dispose(); stage.dispose()
    }
  }, [onFail, still])

  return <div ref={ref} className="wk-3d" aria-hidden="true" />
}
