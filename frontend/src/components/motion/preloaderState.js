// Curtain timeline (seconds): laser frame 0–0.7, logo + copper sweep 0.4–1.3, split 1.3–1.8.
export const PRELOADER_DRAW = 1.3 // the curtain starts to part here
export const PRELOADER_SPLIT = 0.5 // halves travel off-screen

/** The curtain runs on every page load, except for visitors who prefer reduced motion. */
export function shouldRunPreloader() {
  if (typeof window === 'undefined') return false
  try {
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}
