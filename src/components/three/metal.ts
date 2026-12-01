/* Shared Three.js pieces for the polished-metal brand objects (Work wordmark, Contact hanging mark). */
import * as THREE from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'

/** A dark studio with soft-box strips and a chrome "horizon" panel behind the camera. */
export function studio() {
  const room = new THREE.Scene()
  room.background = new THREE.Color(0x07080a)
  const box = (w: number, h: number, x: number, y: number, z: number, ry: number, rx: number, c: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }))
    m.position.set(x, y, z); m.rotation.set(rx, ry, 0); room.add(m)
  }
  box(14, 1.6, 0, 6, 2, 0, Math.PI / 2.4, 0xffffff)
  box(1.2, 9, -7, 1, 3, Math.PI / 2.6, 0, 0xe8eef8)
  box(1.2, 9, 7, 0, 2, -Math.PI / 2.6, 0, 0xffffff)
  box(10, 0.7, 0, -4.5, 4, 0, -Math.PI / 3, 0x9aa3b2)
  box(5, 5, 0, 2, -8, 0, 0, 0x2a2e36)

  const c = document.createElement('canvas')
  c.width = 8; c.height = 256
  const g = c.getContext('2d')!
  const grad = g.createLinearGradient(0, 0, 0, 256)
  grad.addColorStop(0, '#ffffff'); grad.addColorStop(0.3, '#aeb5c0'); grad.addColorStop(0.46, '#dfe4ea')
  grad.addColorStop(0.53, '#c2c8d1'); grad.addColorStop(0.6, '#3b4049'); grad.addColorStop(0.68, '#262a31')
  grad.addColorStop(0.82, '#7f8793'); grad.addColorStop(1, '#eef1f5')
  g.fillStyle = grad; g.fillRect(0, 0, 8, 256)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  const back = new THREE.Mesh(new THREE.PlaneGeometry(30, 18), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }))
  back.position.set(0, 0, 9); back.rotation.y = Math.PI
  room.add(back)
  return room
}

/** WebGL renderer with tone mapping and the studio environment. Returns null when WebGL is unavailable. */
export function createMetalStage() {
  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  } catch {
    return null
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.15
  renderer.outputColorSpace = THREE.SRGBColorSpace
  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromScene(studio(), 0.02).texture
  scene.environment = env
  const dispose = () => { env.dispose(); pmrem.dispose(); renderer.dispose(); renderer.domElement.remove() }
  return { renderer, scene, dispose }
}

/** Polished chrome. */
export function chrome() {
  return new THREE.MeshPhysicalMaterial({
    color: 0xf2f4f7, metalness: 1, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.5,
  })
}

/** SVG path (brand geometry, y up = negative) → beveled extrusion centred on the origin. */
export function extrudePath(path: string, depth: number, bevel = { thickness: 46, size: 22 }) {
  const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="${path}"/></svg>`)
  const shapes = data.paths.flatMap((p) => SVGLoader.createShapes(p)) // keeps evenodd holes; toShapes() does not
  const geo = new THREE.ExtrudeGeometry(shapes, {
    depth, bevelEnabled: true, bevelThickness: bevel.thickness, bevelSize: bevel.size, bevelSegments: 6, curveSegments: 16,
  })
  geo.scale(1, -1, 1)
  geo.computeBoundingBox()
  const bb = geo.boundingBox!
  geo.translate(-(bb.min.x + bb.max.x) / 2, -(bb.min.y + bb.max.y) / 2, -(bb.min.z + bb.max.z) / 2)
  geo.computeVertexNormals()
  geo.computeBoundingBox()
  return geo
}
