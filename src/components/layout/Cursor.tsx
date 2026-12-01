import { useRef } from 'react'
import { animated, finePointer, gsap, useGSAP } from '../../lib/motion'

/** Small dot that follows the pointer and grows over links, buttons and [data-big] cards. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const cur = ref.current
    if (!animated || !finePointer || !cur) return
    const cx = gsap.quickTo(cur, 'x', { duration: 0.25, ease: 'power3' })
    const cy = gsap.quickTo(cur, 'y', { duration: 0.25, ease: 'power3' })
    const move = (e: PointerEvent) => { cx(e.clientX - 5); cy(e.clientY - 5) }
    const over = (e: PointerEvent) => cur.classList.toggle('big', !!(e.target as Element).closest?.('a,button,[data-big]'))
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerover', over)
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerover', over) }
  })

  return <div className="cur" ref={ref} aria-hidden="true" />
}
