import { motion } from 'motion/react'

import { Button } from '../components/Button'
import { hero } from '../content'

const ease = [0.22, 1, 0.36, 1] as const

// The split hero: the words on the left five columns, the crew photograph on
// the right six, both ending inside the first screen.
export function Hero() {
  return (
    <section id="top" className="section hero">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-6">
        <div className="lg:col-span-5">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="text-[14px] leading-[1.5] text-ink/75"
          >
            {hero.notice}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease }}
            className="mt-4 text-[32px] leading-[1.05] tracking-[-0.035em] sm:text-[48px] sm:tracking-[-0.04em] lg:text-[clamp(52px,4.5vw,72px)]"
          >
            {hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
            className="mt-5 max-w-[42ch] text-[16px] leading-[1.5] text-muted sm:text-[18px] lg:mt-6 lg:text-[20px]"
          >
            {hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="mt-6 flex flex-col gap-2 sm:flex-row sm:gap-3 lg:mt-8"
          >
            <Button href={hero.primary.href} target="_blank" rel="noreferrer">
              {hero.primary.label}
            </Button>
            <Button href={hero.secondary.href} variant="secondary">
              {hero.secondary.label}
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 text-[14px] text-faint lg:mt-5"
          >
            {hero.fact}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
          className="lg:col-span-6 lg:col-start-7"
        >
          <div className="shot h-[240px] sm:h-[380px] lg:h-[calc(100svh-192px)]">
            <img src={hero.image} alt={hero.imageAlt} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
