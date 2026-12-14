import { useEffect, useRef, useState } from 'react'
import { MapPin } from 'lucide-react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { EASE_IN_OUT } from './motion/hooks'

const officeLocation = { lat: 17.4379, lng: 78.4513 }

const mapEmbedUrl = `https://www.google.com/maps?q=${officeLocation.lat},${officeLocation.lng}&z=16&output=embed`
const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${officeLocation.lat},${officeLocation.lng}`

export default function OfficeMap() {
  const frameRef = useRef(null)
  const reduce = useReducedMotion()
  const inView = useInView(frameRef, { once: true, margin: '200px 0px' })
  const [loaded, setLoaded] = useState(false)
  const [timedOut, setTimedOut] = useState(false)
  // Open the iris when the map has loaded, or after a short wait so a slow embed never hides the frame.
  const revealed = loaded || timedOut

  useEffect(() => {
    if (!inView) return undefined
    const timer = window.setTimeout(() => setTimedOut(true), 2500)
    return () => window.clearTimeout(timer)
  }, [inView])

  return (
    <div>
      <div
        ref={frameRef}
        className="relative h-[320px] w-full overflow-hidden rounded-md border border-slate-200 bg-slate-100 sm:h-[360px]"
      >
        {/* Blueprint placeholder with a dropping pin, shown until the live map irises open. */}
        <div aria-hidden="true" className="absolute inset-0 bg-[#F8F7F4] bg-hero-grid bg-[size:28px_28px]">
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="flex flex-col items-center text-sand"
              initial={reduce ? false : { y: -60, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : undefined}
              transition={{ type: 'spring', stiffness: 260, damping: 14 }}
            >
              <MapPin size={34} strokeWidth={2.2} />
              <motion.span
                className="mt-1 h-1.5 w-6 rounded-full bg-[#252525]/20"
                initial={reduce ? false : { scaleX: 0.3 }}
                animate={inView ? { scaleX: 1 } : undefined}
                transition={{ type: 'spring', stiffness: 260, damping: 14 }}
              />
            </motion.div>
          </div>
        </div>

        {inView && (
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { clipPath: 'circle(0% at 50% 50%)' }}
            animate={revealed || reduce ? { clipPath: 'circle(150% at 50% 50%)' } : undefined}
            transition={{ duration: 1.1, ease: EASE_IN_OUT }}
          >
            <iframe
              title="Adhvik Infra Projects office location on Google Maps"
              src={mapEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              onLoad={() => setLoaded(true)}
            />
          </motion.div>
        )}
      </div>
      <a
        href={mapLinkUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-navy"
      >
        <MapPin size={15} className="text-sand" /> <span className="link-underline">Open in Google Maps</span>
      </a>
    </div>
  )
}
