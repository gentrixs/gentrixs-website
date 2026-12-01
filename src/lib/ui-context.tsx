import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { lenis } from './motion'

type UI = { menuOpen: boolean; setMenu: (open: boolean) => void; talkOpen: boolean; setTalk: (open: boolean) => void }

const UIContext = createContext<UI | null>(null)

export function UIProvider({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const [talkOpen, setTalkOpen] = useState(false)

  /* only one overlay at a time: opening the menu closes the "Let's talk" panel and the other way round */
  const setMenu = useCallback((open: boolean) => { setMenuOpen(open); if (open) setTalkOpen(false) }, [])
  const setTalk = useCallback((open: boolean) => { setTalkOpen(open); if (open) setMenuOpen(false) }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menuOpen)
    document.documentElement.classList.toggle('talk-open', talkOpen)
    if (lenis) { if (menuOpen || talkOpen) lenis.stop(); else lenis.start() }
  }, [menuOpen, talkOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenuOpen(false); setTalkOpen(false) } }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const value = useMemo(() => ({ menuOpen, setMenu, talkOpen, setTalk }), [menuOpen, setMenu, talkOpen, setTalk])
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export function useUI() {
  const ui = useContext(UIContext)
  if (!ui) throw new Error('useUI must be used inside <UIProvider>')
  return ui
}
