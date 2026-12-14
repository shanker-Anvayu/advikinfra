import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import Odometer from '../motion/Odometer'
import { stats } from '../../data/siteContent'
import { INDIA_PATH, INDIA_VIEW_H, INDIA_VIEW_W, projectLonLat } from './indiaOutline'

const VIEW_W = INDIA_VIEW_W
const VIEW_H = INDIA_VIEW_H
const project = projectLonLat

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
    <section ref={ref} className="relative z-10 h-[170vh] bg-obsidian md:h-[180vh]" style={{ backgroundColor: '#05070B' }} aria-label="Company at a glance">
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
              className="absolute inset-0 h-full w-full overflow-visible"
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
              <path d={INDIA_PATH} fill="none" stroke="#FDBA74" strokeOpacity="0.7" strokeWidth="1.2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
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
                <dd className={`font-display text-[clamp(2.4rem,6.2vw,5.25rem)] font-extrabold uppercase leading-none ${String(stat.value).length > 6 ? 'tracking-[-0.045em]' : 'tracking-tight'} text-white`}>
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
