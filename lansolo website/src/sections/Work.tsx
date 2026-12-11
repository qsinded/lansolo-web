import { SectionHead } from '../components/SectionHead'
import { work } from '../content'

// Two install photographs on the column lines. No words under a photograph;
// the head row names the set once.
export function Work() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionHead title={work.title} description={work.description} link={work.link} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16">
          {work.items.map((item) => (
            <a
              key={item.image}
              href={work.link.href}
              target="_blank"
              rel="noreferrer"
              className="shot aspect-[4/3]"
            >
              <img src={item.image} alt={item.alt} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
