import { createContext, useContext, useSyncExternalStore } from 'react'

export const EASE_OUT = [0.22, 1, 0.36, 1]
export const EASE_IN_OUT = [0.76, 0, 0.24, 1]

const DESKTOP_QUERY = '(min-width: 1024px) and (pointer: fine)'

const subscribeDesktop = (callback) => {
  const media = window.matchMedia(DESKTOP_QUERY)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}

/** True only on wide screens with a fine pointer — gates parallax and other scroll-linked decoration. */
export function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  )
}

/** Seconds to hold mount-time entrances so they start once the route wipe has uncovered the page. */
export const EnterDelayContext = createContext(0)

export function useEnterDelay() {
  return useContext(EnterDelayContext)
}

const subscribeQuery = (query) => (callback) => {
  const media = window.matchMedia(query)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}
const subscribers = new Map()

/** Live result of a CSS media query (false during non-browser rendering). */
export function useMediaQuery(query) {
  if (!subscribers.has(query)) subscribers.set(query, subscribeQuery(query))
  return useSyncExternalStore(
    subscribers.get(query),
    () => window.matchMedia(query).matches,
    () => false,
  )
}
