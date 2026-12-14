import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'

// Isometric projection of plan coordinates (x, y in 0..10) with height z.
const S = 26
const COS = Math.cos(Math.PI / 6)
const iso = (x, y, z = 0) => [(x - y) * COS * S + 280, (x + y) * 0.5 * S - z]
const pt = (x, y, z) => iso(x, y, z).map((n) => n.toFixed(1)).join(',')
const plate = (z = 0) => `M${pt(0, 0, z)} L${pt(10, 0, z)} L${pt(10, 10, z)} L${pt(0, 10, z)} Z`

const piles = []
for (let x = 1.5; x <= 8.5; x += 2.33) for (let y = 1.5; y <= 8.5; y += 2.33) piles.push([x, y])
const columns = [[1, 1], [5, 1], [9, 1], [1, 5], [5, 5], [9, 5], [1, 9], [5, 9], [9, 9]]

// Layer labels are existing service capabilities from siteContent.
const LAYERS = [
  {
    key: 'foundations',
    label: 'Foundations and structural works',
    art: (
      <>
        {piles.map(([x, y]) => {
          const [cx, cy] = iso(x, y)
          return <ellipse key={`${x}-${y}`} cx={cx} cy={cy} rx="9" ry="5" />
        })}
      </>
    ),
  },
  {
    key: 'drainage',
    label: 'Drainage and site works',
    art: (
      <>
        <path d={`M${pt(0, 3)} L${pt(10, 3)} M${pt(0, 7)} L${pt(10, 7)} M${pt(5, 0)} L${pt(5, 10)}`} />
        <path d={`M${pt(0, 3.4)} L${pt(10, 3.4)} M${pt(0, 7.4)} L${pt(10, 7.4)}`} strokeDasharray="4 5" />
      </>
    ),
  },
  {
    key: 'frame',
    label: 'Plant support systems',
    art: (
      <>
        {columns.map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${pt(x, y)} L${pt(x, y, 46)}`} />
        ))}
        <path d={`M${pt(1, 1, 46)} L${pt(9, 1, 46)} L${pt(9, 9, 46)} L${pt(1, 9, 46)} Z M${pt(5, 1, 46)} L${pt(5, 9, 46)} M${pt(1, 5, 46)} L${pt(9, 5, 46)}`} />
      </>
    ),
  },
  {
    key: 'utility',
    label: 'Utility infrastructure development',
    art: (
      <>
        {[[2.5, 2.5], [2.5, 6.5], [6.5, 2.5]].map(([x, y]) => (
          <path
            key={`${x}-${y}`}
            d={`M${pt(x, y)} L${pt(x + 2, y)} L${pt(x + 2, y + 2)} L${pt(x, y + 2)} Z M${pt(x, y, 22)} L${pt(x + 2, y, 22)} L${pt(x + 2, y + 2, 22)} L${pt(x, y + 2, 22)} Z M${pt(x, y + 2)} L${pt(x, y + 2, 22)} M${pt(x + 2, y + 2)} L${pt(x + 2, y + 2, 22)} M${pt(x + 2, y)} L${pt(x + 2, y, 22)}`}
          />
        ))}
        <path d={`M${pt(7.6, 7.6)} L${pt(8.4, 8.4, 70)} L${pt(9.2, 7.6)} M${pt(7.9, 7.9, 28)} L${pt(8.9, 7.9, 28)} M${pt(8.1, 8.1, 50)} L${pt(8.7, 8.1, 50)} M${pt(7.2, 8.4, 62)} L${pt(9.6, 8.4, 62)}`} />
      </>
    ),
  },
]

function Layer({ layer, index, explode, active, reduce, onSelect }) {
  const gap = useTransform(explode, [0, 1], [22, 78])
  const y = useTransform(gap, (value) => -index * value - (active ? 14 : 0))
  return (
    <motion.g
      style={{ y: reduce ? -index * 60 - (active ? 14 : 0) : y }}
      className="cursor-pointer"
      onPointerEnter={(event) => event.pointerType === 'mouse' && onSelect(index)}
      onClick={() => onSelect(index)}
    >
      <path d={plate()} fill={active ? 'rgba(234,88,12,0.22)' : 'rgba(255,255,255,0.03)'} stroke={active ? '#EA580C' : 'rgba(255,255,255,0.28)'} strokeWidth="1.4" />
      <g fill="none" stroke={active ? '#FDBA74' : 'rgba(255,255,255,0.4)'} strokeWidth="1.3" strokeLinecap="round">
        {layer.art}
      </g>
    </motion.g>
  )
}

/** Exploded isometric site section: layers separate on scroll; hover, tap or the chips isolate one layer. */
export default function BlueprintLayerExplorer() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [active, setActive] = useState(LAYERS.length - 1)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'center 0.45'] })
  const explode = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  return (
    <div ref={ref} className="grid items-center gap-10 rounded-[2rem] bg-obsidian p-6 text-white md:p-10 lg:grid-cols-[1.25fr_1fr]">
      <div className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl bg-blueprint bg-[size:32px_32px]" />
        <svg viewBox="0 -10 560 590" className="relative h-auto w-full" role="img" aria-label={`Exploded site section. Highlighted layer: ${LAYERS[active].label}`}>
          <g transform="translate(0 300)">
            {LAYERS.map((layer, index) => (
              <Layer key={layer.key} layer={layer} index={index} explode={explode} active={active === index} reduce={reduce} onSelect={setActive} />
            ))}
          </g>
        </svg>
      </div>

      <div>
        <div className="eyebrow mb-5 text-ember">Layer explorer</div>
        <ol className="space-y-2">
          {LAYERS.map((layer, index) => {
            const isActive = active === index
            return (
              <li key={layer.key}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(index)}
                  onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(index)}
                  className={`relative flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-left transition-colors ${isActive ? 'text-black' : 'text-white/75 hover:text-white'}`}
                >
                  {isActive && (
                    <motion.span layoutId="layer-explorer-pill" className="absolute inset-0 rounded-2xl bg-white" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />
                  )}
                  <span className={`relative font-mono text-xs ${isActive ? 'text-ember' : 'text-white/40'}`}>L{index + 1}</span>
                  <span className="relative text-base font-semibold">{layer.label}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
