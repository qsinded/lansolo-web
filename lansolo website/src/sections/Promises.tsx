import { StatementLine } from '../components/StatementLine'
import { statement } from '../content'

// The banner's line, set large, with the three promises under it.
export function Statement() {
  return (
    <section className="section">
      <div className="wrap flex flex-1 flex-col">
        <StatementLine line={statement.line} />
        <p className="mt-6 max-w-[50ch] text-[16px] leading-[1.6] text-muted">{statement.description}</p>

        <ul className="mt-16 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:mt-24">
          {statement.items.map((item) => (
            <li key={item.key} className="border-t border-line pt-5">
              <h3 className="text-[20px] leading-[1.3] tracking-[-0.02em]">{item.title}</h3>
              <p className="mt-2 max-w-[36ch] text-[16px] leading-[1.6] text-muted">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
