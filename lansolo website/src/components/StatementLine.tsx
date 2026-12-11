import { useScroll, useMotionValueEvent, useReducedMotion } from 'motion/react'
import { useRef, useState } from 'react'

// One dealt moment: the statement rests at half ink and turns to ink word by
// word as it crosses the middle of the screen. Under reduced motion every word
// rests at full ink.
export function StatementLine({ line }: { line: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const still = useReducedMotion()
  const [progress, setProgress] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.6'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setProgress(v))

  const words = line.split(' ')
  const inked = still ? words.length : Math.round(progress * words.length)

  return (
    <h2
      ref={ref}
      className="max-w-[18ch] text-[38px] leading-[1.06] tracking-[-0.035em] sm:text-[64px]"
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="statement-word" style={{ opacity: i < inked ? 1 : 0.45 }}>
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </h2>
  )
}
