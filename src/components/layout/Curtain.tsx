import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { animated, gsap, lenis, ScrollTrigger } from '../../lib/motion'
import { useUI } from '../../lib/ui-context'

const nextFrames = (fn: () => void) => requestAnimationFrame(() => requestAnimationFrame(fn))

function jumpTo(hash: string) {
  if (animated) ScrollTrigger.refresh() // pins of a freshly mounted page must be measured before we look up the target
  const target = hash ? document.querySelector<HTMLElement>(hash) : null
  lenis?.resize() // Lenis still holds the previous page's height; without this the jump is clamped to it
  if (lenis) lenis.scrollTo(target ?? 0, { immediate: true, force: true })
  else if (target) target.scrollIntoView()
  else window.scrollTo(0, 0)
  if (animated) ScrollTrigger.update()
}

/**
 * Blind-style wipe behind every internal link.
 * Same page (#section): cover, jump, reveal. Another page (/services, /#contact): cover, change route,
 * wait for the new page to mount, jump to the top or the #section, reveal.
 * Plain <a href> is enough anywhere in the app; this component turns it into client-side navigation.
 */
export function Curtain() {
  const ref = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { setMenu } = useUI()
  const path = useRef(location.pathname)
  const viaCurtain = useRef(false)

  /* back / forward buttons: no wipe, just land in the right place */
  useEffect(() => {
    const changed = path.current !== location.pathname
    path.current = location.pathname
    if (!changed || viaCurtain.current) return
    nextFrames(() => jumpTo(location.hash))
  }, [location])

  useEffect(() => {
    const bars = ref.current ? Array.from(ref.current.children) : []
    let busy = false

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement | null
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return
      const url = new URL(a.href, window.location.href)
      if (url.origin !== window.location.origin) return
      e.preventDefault()
      if (busy) return

      const samePage = (a.getAttribute('href') ?? '').startsWith('#') || url.pathname === path.current
      const go = () => {
        if (samePage) return jumpTo(url.hash)
        viaCurtain.current = true
        if (lenis) lenis.scrollTo(0, { immediate: true, force: true }); else window.scrollTo(0, 0)
        navigate(url.pathname + url.hash)
      }
      setMenu(false)

      if (!animated) {
        go()
        if (!samePage) nextFrames(() => { jumpTo(url.hash); viaCurtain.current = false })
        return
      }

      busy = true
      const reveal = () => gsap.timeline({ onComplete: () => { busy = false } })
        .set(bars, { transformOrigin: '50% 0%' })
        .to(bars, { scaleY: 0, duration: 0.6, ease: 'power3.inOut', stagger: { each: 0.05, from: 'end' } }, 0.1)
      gsap.timeline()
        .set(bars, { transformOrigin: '50% 100%' })
        .to(bars, { scaleY: 1, duration: 0.55, ease: 'power3.inOut', stagger: { each: 0.05, from: 'end' } })
        .add(() => {
          go()
          if (samePage) return reveal()
          nextFrames(() => { jumpTo(url.hash); viaCurtain.current = false; reveal() })
        })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [navigate, setMenu])

  return (
    <div className="curtain" ref={ref} aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => <i key={i} />)}
    </div>
  )
}
