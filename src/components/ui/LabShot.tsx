/* Six placeholder thumbnails for the Lab section, drawn in CSS (.s1 … .s6 in site.css).
   To use real work: pass `src` (image or .mp4) and it renders that instead of the mockup. */

const mockups = [
  <>
    <span className="m a">Gentrixs<br />Agents</span><span className="lbl">AI</span>
    <span className="blk"><i /><i /><i /></span><span className="t">Agents<br />that do<br />the<br />work</span>
    <span className="sq" /><span className="m b">Placeholder 01 · agent console</span>
  </>,
  <>
    <span className="m a">Voice · Placeholder 02</span>
    <span className="wave">{[30, 60, 90, 45, 75, 35, 85, 50, 25].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</span>
    <span className="t">Talk to<br />your CRM.</span><span className="btn">Hear a call</span>
  </>,
  <>
    <span className="m a">Sales intelligence · placeholder 03</span><span className="t">Pulse®</span>
    <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,16 12,14 22,15 33,9 45,11 56,6 68,8 80,3 100,4" fill="none" stroke="#f4ede7" strokeWidth=".6" /></svg>
    <span className="m b">Signals in.<br />Accounts out.</span>
  </>,
  <>
    <span className="pane">
      <span className="sheet"><b>Paper Mind</b>{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</span>
      <span className="opts">{['Unit 1', 'Unit 2', 'Unit 3', 'Unit 4'].map((u) => <span key={u}>{u}</span>)}</span>
    </span>
  </>,
  <>
    <span className="m a">Gentrixs® · placeholder 05</span><span className="ph1" /><span className="ph2" />
    <span className="mid">New<b>Products</b></span><span className="t">2026</span>
  </>,
  <>
    <span className="ar l">↗</span><span className="ar r">↖</span>
    <span className="m tags"><span>[ AI posts ]</span><span>[ Approval ]</span><span>[ Analytics ]</span></span>
    <span className="t">PostNexa<br />Social Studio</span>
  </>,
]

export const LAB_SHOT_COUNT = mockups.length

export function LabShot({ index, src }: { index: number; src?: string }) {
  const i = index % mockups.length
  const media = src
    ? /\.(mp4|webm)$/i.test(src)
      ? <video src={src} muted loop autoPlay playsInline style={{ inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      : <img src={src} alt="" style={{ inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
    : mockups[i]
  return <div className={`shot s${i + 1}`}>{media}</div>
}
