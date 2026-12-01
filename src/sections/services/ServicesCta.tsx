import { useRef } from 'react'
import { Footer } from '../../components/layout/Footer'
import { servicesCta } from '../../content/services'
import { animated, fillText, gsap, useGSAP } from '../../lib/motion'

export function ServicesCta() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!animated) return
    const q = gsap.utils.selector(root)
    const revert = fillText(q('h2')[0] as HTMLElement)
    /* animate the wrapper, not the links: .ulink has its own CSS opacity transition */
    gsap.from(q('.links'), { y: 30, opacity: 0, scrollTrigger: { trigger: q('.links')[0], start: 'top 90%' } })
    return revert
  }, { scope: root })

  return (
    <section className="contact sv-cta" ref={root}>
      <h2>{servicesCta.title}</h2>
      <div className="links">
        {servicesCta.links.map((l) => <a className="ulink" href={l.href} key={l.href}>{l.label}</a>)}
      </div>
      <Footer />
    </section>
  )
}
