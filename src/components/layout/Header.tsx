import { useRef } from 'react'
import { animated, ScrollTrigger, useGSAP } from '../../lib/motion'
import { useUI } from '../../lib/ui-context'
import { Wordmark } from '../ui/Wordmark'

export function Header() {
  const { menuOpen, setMenu, talkOpen, setTalk } = useUI()
  const ref = useRef<HTMLElement>(null)

  /* hides on scroll down, comes back on scroll up */
  useGSAP(() => {
    if (!animated) return
    ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: (s) => {
        const open = /menu-open|talk-open/.test(document.documentElement.className)
        ref.current?.classList.toggle('hide', s.direction === 1 && s.scroll() > 300 && !open)
      },
    })
  })

  return (
    <header className="hdr" ref={ref}>
      <a className="logo" href="/" aria-label="Gentrixs, home"><Wordmark /></a>
      <div className="hdr-r">
        {/* opens the full-screen project form (components/layout/TalkPanel) */}
        <button className="pill solid" type="button" aria-expanded={talkOpen} aria-controls="talk" onClick={() => setTalk(!talkOpen)}>
          {talkOpen ? 'Close' : "Let's talk"}
        </button>
        <button className="pill" type="button" aria-expanded={menuOpen} aria-controls="menu" onClick={() => setMenu(!menuOpen)}>
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  )
}
