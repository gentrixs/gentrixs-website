import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const mq = (q: string) => typeof window !== 'undefined' && window.matchMedia(q).matches

/** User asked the OS for less motion: the page stays complete and readable, just static. */
export const reduceMotion = mq('(prefers-reduced-motion: reduce)')
/** Mouse / trackpad (custom cursor only shows here). */
export const finePointer = mq('(hover:hover) and (pointer:fine)')
/** Whether the scroll-motion layer runs at all. */
export const animated = !reduceMotion

export const DESKTOP = '(min-width: 900px)'
export const MOBILE = '(max-width: 899px)'

/** One smooth-scroll instance for the whole app (null when motion is off). */
export let lenis: Lenis | null = null

/** Call once before React renders. Adds the `.js` class the motion CSS depends on. */
export function bootMotion() {
  if (!animated) return
  document.documentElement.classList.add('js')
  ScrollTrigger.config({ ignoreMobileResize: true })
  gsap.defaults({ ease: 'expo.out', duration: 1.2 })

  lenis = new Lenis({ lerp: 0.085 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis?.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)

  /* open the page with ?debug to inspect triggers from the console: __ST.getAll() */
  if (new URLSearchParams(location.search).has('debug')) Object.assign(window, { __ST: ScrollTrigger })
}

export const random = gsap.utils.random

type Split = { items: HTMLElement[]; revert: () => void }

/**
 * Wraps words ('w') or characters ('ch') in spans, keeping words unbroken.
 * Returns a revert() that puts the original text back (needed for React StrictMode / unmount).
 */
export function splitText(el: HTMLElement, mode: 'w' | 'ch'): Split {
  const original = el.textContent ?? ''
  const items: HTMLElement[] = []
  el.textContent = ''
  const words = original.split(' ')
  words.forEach((word, wi) => {
    const w = document.createElement('span')
    w.className = 'w'
    if (mode === 'ch') {
      for (const c of word) {
        const s = document.createElement('span')
        s.className = 'ch'
        s.textContent = c
        w.appendChild(s)
        items.push(s)
      }
    } else {
      w.textContent = word
      items.push(w)
    }
    el.appendChild(w)
    if (wi < words.length - 1) el.appendChild(document.createTextNode(' '))
  })
  return { items, revert: () => { el.textContent = original } }
}

/** Ghost text that lights up word by word as you scroll. Returns the revert for the split. */
export function fillText(el: HTMLElement | null, start = 'top 88%', end = 'top 40%') {
  if (!el) return () => {}
  const { items, revert } = splitText(el, 'w')
  gsap.fromTo(items, { opacity: 0.12 }, {
    opacity: 1, stagger: 0.08, ease: 'none',
    scrollTrigger: { trigger: el, start, end, scrub: 0.5 },
  })
  return revert
}

export { gsap, ScrollTrigger, useGSAP }
