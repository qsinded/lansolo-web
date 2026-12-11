import { SectionHead } from '../components/SectionHead'
import { steps } from '../content'

// Three steps as wide ruled rows: the number, then the step, then the line.
export function Steps() {
  return (
    <section id="how" className="section">
      <div className="wrap">
        <SectionHead title={steps.title} description={steps.description} />

        <ol className="mt-12 lg:mt-20">
          {steps.items.map((step, i) => (
            <li
              key={step.title}
              className="grid gap-x-8 gap-y-3 border-t border-line py-8 last:border-b sm:grid-cols-[48px_1fr] lg:grid-cols-[64px_320px_1fr] lg:py-10"
            >
              <span className="text-[13px] font-medium tabular-nums leading-[2] text-faint">0{i + 1}</span>
              <h3 className="text-[24px] leading-[1.25] tracking-[-0.02em]">{step.title}</h3>
              <p className="max-w-[52ch] text-[16px] leading-[1.6] text-muted sm:col-start-2 lg:col-start-3">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
