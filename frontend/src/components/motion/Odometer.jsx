import { motion, useTransform } from 'motion/react'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

/** Clean letter run that lands on `char`: the five letters before it in the alphabet (wrapping). */
const letterRun = (char) => {
  const upper = char.toUpperCase()
  const at = ALPHABET.indexOf(upper)
  const run = Array.from({ length: 5 }, (_, n) => ALPHABET[(at - 5 + n + 26) % 26])
  return [...run, char]
}

function Column({ glyphs, final, progress, range }) {
  const y = useTransform(progress, range, ['0em', `-${glyphs.length - 1}em`], { clamp: true })
  return (
    // The invisible final glyph sizes the column, so spacing matches static text exactly.
    <span className="relative inline-block h-[1em] overflow-hidden align-top leading-none">
      <span className="invisible">{final}</span>
      <motion.span className="absolute inset-x-0 top-0 flex flex-col items-center" style={{ y }}>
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
 * Slot-machine counter scrubbed by a 0→1 progress value. Digits spin a full turn and land on their
 * value; letters roll through clean uppercase letters only. Screen readers get the final string;
 * `isStatic` renders it plainly (reduced motion).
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
            glyphs = letterRun(char)
          } else {
            return (
              <span key={index} className="inline-block leading-none">
                {char}
              </span>
            )
          }
          return <Column key={index} glyphs={glyphs} final={char} progress={progress} range={[from, to]} />
        })}
      </span>
    </span>
  )
}
