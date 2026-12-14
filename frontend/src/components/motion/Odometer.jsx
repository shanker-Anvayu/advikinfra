import { motion, useTransform } from 'motion/react'

const SCRAMBLE = ['#', '/', '0', '7', 'X', '4', '+', '9']

function Column({ glyphs, progress, range }) {
  const y = useTransform(progress, range, ['0em', `-${glyphs.length - 1}em`], { clamp: true })
  return (
    <span className="inline-block h-[1em] overflow-hidden align-top leading-none">
      <motion.span className="flex flex-col" style={{ y }}>
        {glyphs.map((glyph, index) => (
          <span key={index} className="block h-[1em] leading-none">
            {glyph}
          </span>
        ))}
      </motion.span>
    </span>
  )
}

/**
 * Slot-machine counter scrubbed by a 0→1 progress value. Digits spin through a full turn and land on
 * their value; letters flicker through scramble glyphs. Columns land left to right.
 * Screen readers get the final string; `static` renders it plainly (reduced motion).
 */
export default function Odometer({ value, progress, start = 0, end = 1, isStatic = false, className = '' }) {
  const text = String(value)
  if (isStatic || !progress) return <span className={className}>{text}</span>

  const chars = Array.from(text)
  const span = end - start
  return (
    <span className={`inline-flex ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {chars.map((char, index) => {
          const from = start + (index / chars.length) * span * 0.35
          const to = from + span * 0.65
          let glyphs
          if (/\d/.test(char)) {
            const digit = Number(char)
            glyphs = [...Array.from({ length: 10 }, (_, n) => String(n)), ...Array.from({ length: digit + 1 }, (_, n) => String(n))]
          } else if (/[A-Za-z]/.test(char)) {
            glyphs = [...SCRAMBLE.slice(index % 3, (index % 3) + 5), char]
          } else {
            return (
              <span key={index} className="inline-block leading-none">
                {char}
              </span>
            )
          }
          return <Column key={index} glyphs={glyphs} progress={progress} range={[from, to]} />
        })}
      </span>
    </span>
  )
}
