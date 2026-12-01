import { WORDMARK_PATH, WORDMARK_VIEWBOX } from '../../assets/brand/wordmark'

/** The Gentrixs wordmark. Colour comes from `currentColor` (white on dark, #0A0C10 on light). */
export function Wordmark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox={WORDMARK_VIEWBOX} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path fillRule="evenodd" fill="currentColor" d={WORDMARK_PATH} />
    </svg>
  )
}
