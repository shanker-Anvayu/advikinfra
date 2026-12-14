import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import Odometer from '../motion/Odometer'
import { stats } from '../../data/siteContent'

// Simplified India outline (lon, lat), projected linearly: 20 SVG units per degree.
const OUTLINE = [
  [74.6, 37.0], [75.9, 36.6], [77.8, 35.5], [79.2, 34.4], [78.8, 32.6], [79.4, 31.0], [80.6, 30.3], [81.2, 30.0],
  [82.6, 29.3], [84.2, 28.3], [85.8, 27.4], [87.4, 26.5], [88.1, 26.6], [88.2, 27.9], [88.9, 27.4], [89.8, 26.8],
  [92.0, 26.9], [92.1, 27.8], [93.6, 28.6], [94.8, 29.3], [96.2, 29.4], [97.3, 28.2], [96.2, 27.3], [95.3, 26.7],
  [94.7, 25.4], [94.3, 24.0], [93.4, 23.9], [92.8, 22.2], [92.3, 23.6], [91.6, 24.1], [91.9, 25.1], [90.3, 25.2],
  [89.9, 25.6], [88.6, 24.4], [88.8, 23.3], [89.0, 21.8], [87.9, 21.6], [87.0, 21.4], [86.6, 20.2], [85.3, 19.5],
  [84.2, 18.3], [83.1, 17.4], [82.3, 16.6], [81.2, 16.2], [80.3, 15.6], [80.1, 13.6], [79.9, 11.6], [79.8, 10.3],
  [79.2, 9.6], [78.4, 9.0], [77.5, 8.1], [76.7, 8.8], [76.2, 10.0], [75.7, 11.5], [74.8, 13.2], [74.2, 14.9],
  [73.5, 16.6], [73.0, 18.6], [72.8, 20.4], [72.7, 21.4], [72.2, 21.2], [70.8, 20.7], [69.2, 22.3], [69.8, 22.9],
  [68.4, 23.6], [69.3, 24.3], [70.9, 24.5], [70.3, 25.7], [69.6, 26.9], [70.7, 28.0], [72.0, 29.0], [73.4, 29.9],
  [74.5, 30.9], [74.6, 32.0], [75.2, 32.6], [74.3, 33.3], [73.9, 34.4], [74.6, 37.0],
]
const LON0 = 67
const LAT0 = 38
const UNIT = 20
const VIEW_W = 32 * UNIT
const VIEW_H = 31 * UNIT
const project = ([lon, lat]) => [(lon - LON0) * UNIT, (LAT0 - lat) * UNIT]
const INDIA_PATH = `${OUTLINE.map((point, index) => `${index ? 'L' : 'M'}${project(point).map((n) => n.toFixed(1)).join(' ')}`).join(' ')} Z`

// Sites drawn from the project record (registered office first).
const SITES = [
  [78.45, 17.44], // Hyderabad – registered office
  [85.23, 20.95], // Talcher, Odisha
  [76.65, 12.3], // Kadakola, Mysuru
  [80.6, 16.5], // Krishna & Guntur, A.P.
  [77.9, 15.6], // Secunderabad – Dhone
  [79.4, 13.0], // Walajah – Sholinghur
  [79.9, 24.6], // Daudhan, M.P.
  [88.5, 27.1], // Teesta III
].map(project)

// Scale origin inside central India so the copper canvas fully covers the viewport at the start.
const [OX, OY] = project([78.6, 22.4])
const ORIGIN = `${((OX / VIEW_W) * 100).toFixed(2)}% ${((OY / VIEW_H) * 100).toFixed(2)}%`

export default function IndiaMapStage() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const mapScale = useTransform(scrollYProgress, [0, 0.5], [18, 1], { clamp: true })
  const terrainOpacity = useTransform(scrollYProgress, [0.35, 0.6], [0, 1])
  const terrainShift = useTransform(scrollYProgress, [0.3, 1], [24, -24])
  const hatchOpacity = useTransform(scrollYProgress, [0.45, 0.7], [0, 0.55])
  const pinsOpacity = useTransform(scrollYProgress, [0.55, 0.72], [0, 1])
  const statsOpacity = useTransform(scrollYProgress, [0.45, 0.6], [0, 1])
  const statsY = useTransform(scrollYProgress, [0.45, 0.65], [40, 0])
  const counterProgress = useTransform(scrollYProgress, [0.5, 0.9], [0, 1])

  return (
    <section ref={ref} className="relative z-10 h-[170vh] bg-obsidian md:h-[180vh]" aria-label="Company at a glance">
      <div className="sticky top-0 h-[100dvh] overflow-hidden">
        {/* Isometric terrain lines */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-10 bg-[repeating-linear-gradient(30deg,rgba(234,88,12,0.14)_0_1px,transparent_1px_38px),repeating-linear-gradient(150deg,rgba(234,88,12,0.14)_0_1px,transparent_1px_38px)]"
          style={reduce ? { opacity: 1 } : { opacity: terrainOpacity, y: terrainShift }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#05070B_78%)]" />

        <div className="section-shell relative flex h-full flex-col justify-center gap-6 pb-8 pt-24 lg:flex-row lg:items-center lg:gap-12 lg:pt-20">
          <div className="relative mx-auto h-[46dvh] w-full max-w-[520px] lg:h-[78dvh] lg:max-w-none lg:flex-[1.1]">
            <motion.svg
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              className="absolute inset-0 h-full w-full overflow-visible will-change-transform"
              style={reduce ? undefined : { scale: mapScale, transformOrigin: ORIGIN }}
              aria-hidden="true"
            >
              <defs>
                <pattern id="iso-hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
                  <line x1="0" y1="0" x2="0" y2="14" stroke="#05070B" strokeWidth="1.2" />
                </pattern>
              </defs>
              <path d={INDIA_PATH} fill="#EA580C" />
              <motion.path d={INDIA_PATH} fill="url(#iso-hatch)" style={{ opacity: reduce ? 0.55 : hatchOpacity }} />
              <path d={INDIA_PATH} fill="none" stroke="#FDBA74" strokeOpacity="0.6" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <motion.g style={{ opacity: reduce ? 1 : pinsOpacity }}>
                {SITES.map(([x, y], index) => (
                  <g key={`${x}-${y}`}>
                    <circle cx={x} cy={y} r={index === 0 ? 9 : 6} fill="#05070B" stroke="#FFF7ED" strokeWidth="2.5" />
                    {!reduce && (
                      <circle cx={x} cy={y} r="6" fill="none" stroke="#FFF7ED" strokeWidth="1.5">
                        <animate attributeName="r" values="6;22" dur="2.4s" begin={`${index * 0.3}s`} repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.9;0" dur="2.4s" begin={`${index * 0.3}s`} repeatCount="indefinite" />
                      </circle>
                    )}
                  </g>
                ))}
              </motion.g>
            </motion.svg>
            <motion.div
              aria-hidden="true"
              className="absolute bottom-0 left-0 font-mono text-[10px] tracking-[0.25em] text-white/40 md:text-[11px]"
              style={{ opacity: reduce ? 1 : pinsOpacity }}
            >
              17.4379° N · 78.4513° E
            </motion.div>
          </div>

          <motion.dl
            className="relative grid grid-cols-2 gap-x-6 gap-y-5 lg:flex-1 lg:grid-cols-1 lg:gap-y-7"
            style={reduce ? undefined : { opacity: statsOpacity, y: statsY }}
          >
            {stats.map((stat, index) => (
              <div key={stat.label} className="border-t border-white/15 pt-3">
                <dt className="eyebrow mb-1 text-white/55">
                  <span aria-hidden="true" className="mr-2 text-ember">0{index + 1}</span>
                  {stat.label}
                </dt>
                <dd className="font-display text-[clamp(2.4rem,6.2vw,5.25rem)] font-extrabold uppercase leading-none tracking-tight text-white">
                  <Odometer value={stat.value} progress={counterProgress} start={index * 0.12} end={0.55 + index * 0.12} isStatic={reduce} />
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  )
}
