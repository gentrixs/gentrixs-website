import { useRef } from 'react'
import { LAB_SHOT_COUNT, LabShot } from '../components/ui/LabShot'
import { animated, DESKTOP, gsap, MOBILE, ScrollTrigger, useGSAP } from '../lib/motion'

const RIBBON_MAX = 16

/** Pinned: words slide in and cross, a 3D ribbon of shots sweeps through, then shots settle into a grid. */
export function Lab() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!animated) return
    const q = gsap.utils.selector(root)

    gsap.matchMedia().add({ desk: DESKTOP, mob: MOBILE }, (ctx) => {
      const mob = !!ctx.conditions?.mob
      const sec = root.current!
      const grid = q('.grid6 .shot') as HTMLElement[]
      const N = mob ? 12 : RIBBON_MAX
      const tiles = (q('.ribbon .shot') as HTMLElement[]).slice(0, N)
      let W = 0, H = 0, tw = 0, th = 0, gap = 0, Z0 = 0, AX = 0, AY = 0, CV = 0
      const prog = { h: -2 }
      const DEG = 180 / Math.PI

      const measure = () => {
        W = window.innerWidth; H = window.innerHeight
        tw = mob ? W * 0.4 : Math.min(300, Math.max(170, W * 0.17)); th = tw * 0.7; Z0 = mob ? W : Math.min(820, W * 0.58)
        tiles.forEach((t) => { t.style.width = tw + 'px'; t.style.height = th + 'px'; t.style.margin = `${-th / 2}px 0 0 ${-tw / 2}px` })
        AX = (mob ? 0.95 : 0.52) * W; AY = (mob ? 0.2 : 0.3) * H; CV = (mob ? 0.04 : 0.07) * H
        gap = (tw * 1.06) / Math.sqrt(AX * AX + AY * AY)
      }
      const render = () => {
        for (let i = 0; i < N; i++) {
          const u = prog.h - i * gap, t = tiles[i], a = Math.abs(u)
          if (a > 1.75) { t.style.visibility = 'hidden'; continue }
          const x = u * AX, y = 0.06 * H - u * AY - CV * u * a, z = Z0 * Math.cos(u * 1.25) - 0.5 * Z0
          const dx = AX, dy = -AY - 2 * CV * a, dz = -Z0 * 1.25 * Math.sin(u * 1.25)
          const rz = Math.atan2(dy, dx) * DEG * 0.75, ry = Math.atan2(-dz, dx) * DEG
          t.style.visibility = 'visible'
          t.style.opacity = String(Math.min(1, (1.75 - a) / 0.35))
          t.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateZ(${rz.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
        }
      }
      measure(); render()
      ScrollTrigger.addEventListener('refreshInit', measure)

      const from = mob
        ? [[-0.6, -0.55, -9], [0.6, -0.55, 9], [-1, 0.05, 6], [1, 0.05, -6], [-0.6, 0.7, 8], [0.6, 0.7, -10]]
        : [[-0.32, -0.62, -9], [0, -0.78, 4], [0.34, -0.6, 10], [-0.34, 0.72, 8], [0, 0.85, -4], [0.36, 0.7, -10]]
      const order = mob ? [0, 1, 3, 2, 4, 5] : [0, 1, 2, 5, 4, 3] // bottom row lands right to left on desktop
      const [mwA, mwB, cap, rule] = ['.mwA', '.mwB', '.lab-cap', '.lab-rule'].map((s) => q(s)[0])
      const [orbA, orbB] = q('.orbits ellipse')

      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: sec, start: 'top top', end: mob ? '+=400%' : '+=520%', pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true } })
      tl.fromTo(mwA, { x: () => -0.8 * W }, { x: 0, duration: 1, ease: 'power3.out' }, 0)
        .fromTo(mwB, { x: () => 0.8 * W }, { x: 0, duration: 1, ease: 'power3.out' }, 0)
        .fromTo(cap, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.5)
        .fromTo([orbA, orbB], { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, stagger: 0.4 }, 0.2)
        .fromTo(orbA, { rotation: -8 }, { rotation: 14, svgOrigin: '800 430', duration: 5 }, 0)
        .fromTo(orbB, { rotation: 10 }, { rotation: -12, svgOrigin: '820 470', duration: 5 }, 0)
        .to(q('.orbits'), { opacity: 0, duration: 0.6 }, 4.4)
        .to(mwA, { x: () => 0.4 * W, duration: 2.6 }, 1)
        .to(mwB, { x: () => -0.4 * W, duration: 2.6 }, 1)
        .fromTo(prog, { h: -1.8 }, { h: () => 1.8 + (N - 1) * gap, duration: 3, onUpdate: render }, 0.8)
        .to(cap, { opacity: 0, duration: 0.4 }, 3.3)
        .to(mwA, { x: () => 1.05 * W, duration: 0.8, ease: 'power2.in' }, 3.6)
        .to(mwB, { x: () => -1.05 * W, duration: 0.8, ease: 'power2.in' }, 3.6)
        .add('land', 3.7)
        .to(rule, { scaleX: 1, duration: 1.2, ease: 'power2.inOut' }, 3.8)
      /* each thumbnail flies in from its own side of the screen and settles into its grid cell */
      grid.forEach((g, i) => {
        tl.fromTo(g, { x: () => from[i][0] * W, y: () => from[i][1] * H, rotation: from[i][2], scale: 1.18 }, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1.1, ease: 'power3.out' }, 'land+=' + order[i] * 0.32)
      })
      tl.to({}, { duration: 0.6 })

      return () => {
        ScrollTrigger.removeEventListener('refreshInit', measure)
        tiles.forEach((t) => t.removeAttribute('style'))
      }
    })
  }, { scope: root })

  return (
    <section className="lab light" id="lab" data-name="Lab" ref={root}>
      <svg className="orbits" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
        <ellipse cx="800" cy="430" rx="640" ry="190" pathLength="1" />
        <ellipse cx="820" cy="470" rx="560" ry="260" pathLength="1" />
      </svg>
      <div className="lab-rule" aria-hidden="true" />
      <div className="lab-word mwA" id="mwA">Built in</div>
      <div className="lab-word mwB" id="mwB">The lab</div>
      <p className="cap lab-cap">Exploring ideas through<br />daily build practice.</p>
      {/* the ribbon reuses the six shots below; real media passed to LabShot shows in both places */}
      <div className="ribbon" aria-hidden="true">
        {Array.from({ length: RIBBON_MAX }, (_, i) => <LabShot index={i} key={i} />)}
      </div>
      <div className="grid6">
        {Array.from({ length: LAB_SHOT_COUNT }, (_, i) => <LabShot index={i} key={i} />)}
      </div>
      <div className="lab-foot">
        <p>Concepts, prototypes and interface experiments shared openly as part of our build process.</p>
        <a className="ulink" href="#contact">See more work</a>
      </div>
    </section>
  )
}
