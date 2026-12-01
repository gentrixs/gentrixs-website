import { Wordmark } from '../ui/Wordmark'

/* The counter, bar and exit are animated by the intro timeline in sections/Stage.tsx,
   so the hero can start before the preloader has fully left. Without JS motion, CSS keyframes run instead. */
export function Preloader() {
  return (
    <div className="pre" id="preloader" aria-hidden="true">
      <span className="pre-brand">
        <Wordmark />
        <span className="cap">Loading</span>
      </span>
      <div className="pre-count" id="preCount">100</div>
      <div className="pre-bar" />
    </div>
  )
}
