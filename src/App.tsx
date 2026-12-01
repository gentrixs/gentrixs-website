import { Cursor } from './components/layout/Cursor'
import { Curtain } from './components/layout/Curtain'
import { Grain } from './components/layout/Grain'
import { Header } from './components/layout/Header'
import { Menu } from './components/layout/Menu'
import { Preloader } from './components/layout/Preloader'
import { TalkPanel } from './components/layout/TalkPanel'
import { animated, ScrollTrigger, useGSAP } from './lib/motion'
import { UIProvider } from './lib/ui-context'
import { Route, Routes } from 'react-router'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Services } from './pages/Services'
import { Work } from './pages/Work'
import { WorkDetail } from './pages/WorkDetail'

export default function App() {
  /* Runs after every section has registered its ScrollTriggers: re-measure once fonts and images settle. */
  useGSAP(() => {
    if (!animated) return
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  })

  return (
    <UIProvider>
      <Preloader />
      <Curtain />
      <Grain />
      <Cursor />
      <Header />
      <Menu />
      <TalkPanel />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<WorkDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </UIProvider>
  )
}
