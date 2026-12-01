import { gsap, lenis } from './motion'

let preloaderDone = false

/**
 * Timeline every page builds its entrance on.
 * First visit: the preloader counts up and lifts away, and the page intro starts at `at`
 * (overlapping the lift). Later route changes: no preloader, the intro starts almost at once.
 * Usage: const { tl, at } = createIntro(); tl.to(heading, {...}, at + 0.3)
 */
export function createIntro(): { tl: gsap.core.Timeline; at: number } {
  const tl = gsap.timeline()
  const pre = document.getElementById('preloader')
  if (preloaderDone || !pre) return { tl, at: 0.25 }

  const count = { v: 0 }
  const counter = document.getElementById('preCount')
  lenis?.stop()
  tl.to(count, {
    v: 100, duration: 1.3, ease: 'power2.inOut',
    onUpdate: () => { if (counter) counter.textContent = String(Math.round(count.v)).padStart(3, '0') },
  })
    .to(pre.querySelector('.pre-bar'), { scaleX: 1, duration: 1.3, ease: 'power2.inOut' }, 0)
    .to(pre, {
      yPercent: -101, duration: 1, ease: 'expo.inOut',
      onComplete: () => { pre.style.display = 'none'; preloaderDone = true; lenis?.start() },
    })
  return { tl, at: 1.7 }
}
