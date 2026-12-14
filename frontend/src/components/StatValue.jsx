import CountUp from './motion/CountUp'
import { LetterMask } from './motion/Reveal'

/**
 * Animated stat value that never changes the displayed string:
 * years roll up from two decades earlier, other numbers count up from zero,
 * and words ("MSME", "PAN-India") get a letter-mask reveal instead of fake numbers.
 */
export default function StatValue({ value }) {
  const text = String(value)
  if (/^(19|20)\d{2}$/.test(text)) return <CountUp value={text} from={Number(text) - 20} duration={1.2} />
  if (/\d/.test(text)) return <CountUp value={text} />
  return <LetterMask text={text} />
}
