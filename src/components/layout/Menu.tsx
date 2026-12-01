import type { CSSProperties, FocusEvent, MouseEvent } from 'react'
import { useLocation } from 'react-router'
import { contact, nav } from '../../content/home'
import { animated, gsap } from '../../lib/motion'

/** On hover or keyboard focus the label's letters blur out and come back into focus in a random order. */
function scramble(e: MouseEvent<HTMLAnchorElement> | FocusEvent<HTMLAnchorElement>) {
  if (!animated) return
  const chars = e.currentTarget.querySelectorAll('.mc')
  gsap.fromTo(chars,
    { opacity: 0, filter: 'blur(14px)' },
    { opacity: 1, filter: 'blur(0px)', duration: 0.75, ease: 'power2.out', stagger: { each: 0.055, from: 'random' }, overwrite: true, clearProps: 'filter,opacity' },
  )
}

export function Menu() {
  const { pathname } = useLocation()
  /* the page you are on stays bright, the rest are grey; /work/:slug counts as Work */
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/'))
  return (
    <div className="menu" id="menu">
      <ul>
        {nav.map((item, i) => (
          <li key={item.href}>
            <a href={item.href} className={isActive(item.href) ? 'on' : undefined} aria-current={isActive(item.href) ? 'page' : undefined} style={{ '--i': i } as CSSProperties} onMouseEnter={scramble} onFocus={scramble}>
              <small>{String(i + 1).padStart(2, '0')}</small>
              <span className="mlabel" aria-label={item.label}>
                {Array.from(item.label).map((c, k) => (
                  <span className="mc" aria-hidden="true" key={k}>{c === ' ' ? ' ' : c}</span>
                ))}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="menu-foot cap mut">
        <span>{contact.email}</span><span>Coimbatore, India</span><span>LinkedIn · X · YouTube</span>
      </div>
    </div>
  )
}
