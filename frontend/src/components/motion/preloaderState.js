const STORAGE_KEY = 'advik-preloader-seen'

export const PRELOADER_DRAW = 0.42 // seconds: laser framing + counter
export const PRELOADER_SPLIT = 0.4 // seconds: curtain halves part

/** Whether the curtain should run: once per session, never under reduced motion. */
export function shouldRunPreloader() {
  if (typeof window === 'undefined') return false
  try {
    if (window.sessionStorage.getItem(STORAGE_KEY)) return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

export function markPreloaderSeen() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, '1')
  } catch {
    // Storage unavailable (private mode): the curtain may simply run again next visit.
  }
}
