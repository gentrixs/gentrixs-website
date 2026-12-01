import { useRef, useState, type CSSProperties } from 'react'
import { useParams } from 'react-router'
import { LabShot } from '../components/ui/LabShot'
import { workItems } from '../content/work'
import { usePageMeta } from '../hooks/usePageMeta'
import { createIntro } from '../lib/intro'
import { animated, gsap, useGSAP } from '../lib/motion'
import { NotFound } from './NotFound'

const TABS = [
  { key: 'challenge', label: 'The challenge' },
  { key: 'approach', label: 'Approach' },
  { key: 'outcome', label: 'Outcome' },
  { key: 'whatWeDid', label: 'What we did' },
] as const
type TabKey = (typeof TABS)[number]['key']

/**
 * Case study (/work/:slug). Desktop: the info panel stays fixed on the left while the media column
 * scrolls on the right. Mobile: info first, then the media, stacked.
 */
export function WorkDetail() {
  const { slug } = useParams()
  const index = workItems.findIndex((w) => w.slug === slug)
  if (index < 0) return <NotFound />
  return <CaseStudy index={index} key={slug} />
}

function CaseStudy({ index }: { index: number }) {
  const item = workItems[index]
  const next = workItems[(index + 1) % workItems.length]
  const d = item.detail
  const root = useRef<HTMLElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const [tab, setTab] = useState<TabKey>('challenge')

  usePageMeta(`${item.name} · Work · Gentrixs`, d.tagline)

  useGSAP(() => {
    if (!animated) return
    const q = gsap.utils.selector(root)
    const { tl, at } = createIntro()
    tl.from(q('.wd-panel > *'), { y: 26, opacity: 0, stagger: 0.07, duration: 1.1 }, at)
      .from(q('.wd-media')[0], { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.inOut' }, at - 0.1)
      .from(q('.wd-media')[0].querySelector('.wd-shot'), { y: 90, scale: 0.92, duration: 1.6 }, at + 0.3)

    /* later panels: the mockup rises and tips upright as its panel scrolls in */
    ;(q('.wd-media') as HTMLElement[]).slice(1).forEach((m) => {
      gsap.from(m.querySelector('.wd-shot'), { y: 140, rotationX: 18, transformPerspective: 1200, ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'top 20%', scrub: 0.5 } })
    })
    /* every mockup drifts a little against the scroll */
    ;(q('.wd-media') as HTMLElement[]).forEach((m) => {
      gsap.fromTo(m.querySelector('.wd-bgfill'), { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  }, { scope: root })

  function pick(k: TabKey) {
    if (k === tab) return
    if (!animated || !body.current) return setTab(k)
    gsap.to(body.current, {
      opacity: 0, y: -10, duration: 0.22, ease: 'power2.in',
      onComplete: () => { setTab(k); gsap.fromTo(body.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }) },
    })
  }

  return (
    <main className="wd" ref={root}>
      <aside className="wd-panel">
        <a className="wd-back" href="/work">Back to work</a>
        <div className="wd-head">
          <h1>{item.name}</h1>
          <p className="wd-tag">{d.tagline}</p>
          {item.sample && <span className="sample">Sample content · replace</span>}
        </div>
        <ul className="wd-services">{d.services.map((s) => <li key={s}>· {s}</li>)}</ul>

        <div className="wd-tabs">
          <div className="wd-tablist" role="tablist" aria-label="Project story">
            {TABS.map((t) => (
              <button key={t.key} type="button" role="tab" id={`tab-${t.key}`} aria-selected={tab === t.key} aria-controls="wd-tabpanel" onClick={() => pick(t.key)}>
                {t.label}
              </button>
            ))}
          </div>
          <div className="wd-body" id="wd-tabpanel" role="tabpanel" aria-labelledby={`tab-${tab}`} ref={body}>
            {tab === 'whatWeDid'
              ? <ul>{d.whatWeDid.map((w) => <li key={w}>{w}</li>)}</ul>
              : <p>{d[tab]}</p>}
          </div>
        </div>

        <nav className="wd-foot" aria-label="Work navigation">
          <a href="/work">Back to work</a>
          <a href={`/work/${next.slug}`} aria-label={`Next project: ${next.name}`}>Next</a>
        </nav>
      </aside>

      <div className="wd-gallery">
        {d.gallery.map((g, i) => (
          <figure className="wd-media" key={i} style={{ '--h': g.hue } as CSSProperties}>
            <div className="wd-bgfill" aria-hidden="true" />
            <div className="wd-shot"><LabShot index={g.shot} src={g.src} /></div>
            {!g.src && <span className="slot-tag">Placeholder · project visual {i + 1}</span>}
          </figure>
        ))}
        <a className="wd-next" href={`/work/${next.slug}`}>
          <span className="cap">Next project</span>
          <b>{next.name}</b>
        </a>
      </div>
    </main>
  )
}
