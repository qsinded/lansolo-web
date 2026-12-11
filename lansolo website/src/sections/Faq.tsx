import { Plus } from 'lucide-react'

import { SectionHead } from '../components/SectionHead'
import { faq } from '../content'

// Ruled questions on the ground, the first answer open. Text at 16px.
export function Faq() {
  return (
    <section id="faq" className="section">
      <div className="wrap">
        <SectionHead title={faq.title} />

        <div className="mt-10 max-w-[860px] lg:mt-12 xl:mt-14">
          {faq.items.map((item, i) => (
            <details key={item.q} open={i === 0} className="group border-b border-line first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5">
                <h3 className="text-[17px] leading-[1.4] tracking-[-0.01em] sm:text-[18px]">{item.q}</h3>
                <Plus
                  className="size-4 shrink-0 text-ink/60 transition-transform duration-200 group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <p className="max-w-[62ch] pb-6 pr-8 text-[16px] leading-[1.65] text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
