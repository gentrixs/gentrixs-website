import type { CSSProperties } from 'react'

/** Gradient stand-in for a real image. Pass `src` once the asset exists and it renders the image instead. */
export function Placeholder({ hue = 215, label, src, alt = '', style }: { hue?: number; label?: string; src?: string; alt?: string; style?: CSSProperties }) {
  if (src) return <img className="ph" src={src} alt={alt} loading="lazy" style={{ objectFit: 'cover', width: '100%', height: '100%', ...style }} />
  return <div className="ph" data-label={label} style={{ '--h': hue, ...style } as CSSProperties} />
}
