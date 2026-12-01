import { useEffect } from 'react'
import { usePageMeta } from '../hooks/usePageMeta'
import { createIntro } from '../lib/intro'
import { animated } from '../lib/motion'

export function NotFound() {
  usePageMeta('Page not found · Gentrixs', 'This page does not exist.')
  useEffect(() => { if (animated) createIntro() }, []) // still lifts the preloader on a direct visit
  return (
    <main>
      <section className="sv-hero" style={{ background: 'var(--ink)' }}>
        <div className="sv-hero-mid">
          <p className="cap">404</p>
          <h1>This page is not here.</h1>
          <div className="links" style={{ justifyContent: 'center', marginTop: 32 }}>
            <a className="ulink" href="/">Back to home</a>
            <a className="ulink" href="/services">Services</a>
          </div>
        </div>
        <span />
      </section>
    </main>
  )
}
