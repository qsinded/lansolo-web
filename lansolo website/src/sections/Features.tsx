import { Cable, ShieldCheck, Snowflake, Sun, Wifi, Zap } from 'lucide-react'
import type { ComponentType } from 'react'

import { SectionHead } from '../components/SectionHead'
import { services } from '../content'

const icons: Record<string, ComponentType<{ className?: string }>> = {
  cctv: ShieldCheck,
  wifi: Wifi,
  solar: Sun,
  electrical: Zap,
  fiber: Cable,
  aircon: Snowflake,
}

// Six services, open on the ground: a hairline above each, no card, no shadow.
export function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <SectionHead title={services.title} description={services.description} />

        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-y-10 xl:mt-20 xl:gap-y-16">
          {services.items.map((item) => {
            const Icon = icons[item.key] ?? ShieldCheck
            return (
              <li key={item.key} className="border-t border-line pt-6 xl:pt-8">
                <Icon className="size-5 text-accent" aria-hidden />
                <h3 className="mt-5 text-[20px] leading-[1.3] tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-3 max-w-[36ch] text-[16px] leading-[1.6] text-muted">{item.description}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
