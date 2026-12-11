import { Button } from '../components/Button'
import { Logo } from '../components/Logo'
import { contact, footer, page } from '../content'

function hrefFor(label: string) {
  if (label === 'Facebook page') return page.facebook
  if (label === page.phone) return page.phoneHref
  if (label === 'Work') return '#work'
  if (label === 'How it works') return '#how'
  if (label === 'FAQ') return '#faq'
  return '#services'
}

// The close and the footer are one screen: the main action on the top row,
// the links and the legal row at its foot.
export function Footer() {
  return (
    <footer id="contact" className="section">
      <div className="wrap flex flex-1 flex-col">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <div className="max-w-[620px]">
            <h2 className="text-[34px] leading-[1.05] tracking-[-0.03em] sm:text-[48px]">{contact.title}</h2>
            <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-muted">{contact.description}</p>
            <p className="mt-3 text-[14px] text-faint">{contact.note}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={contact.message.href} size="lg" target="_blank" rel="noreferrer">
              {contact.message.label}
            </Button>
            <Button href={contact.call.href} size="lg" variant="secondary">
              {contact.call.label}
            </Button>
          </div>
        </div>

        <div className="mt-auto pt-16">
          <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr]">
            {footer.columns.map((col) => (
              <div key={col.title}>
                <p className="label pb-3 border-b border-line">{col.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link} className="text-[16px] leading-[1.5] text-muted">
                      {col.title === 'Visit' && link === page.hours ? (
                        link
                      ) : col.title === 'Visit' && link === page.address ? (
                        link
                      ) : (
                        <a
                          href={hrefFor(link)}
                          {...(hrefFor(link).startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                          className="text-ink decoration-1 underline-offset-4 transition-colors hover:underline"
                        >
                          {link}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Logo />
              <p className="max-w-[38ch] text-[13px] leading-[1.5] text-faint">{footer.blurb}</p>
            </div>
            <p className="text-[13px] text-faint">{footer.legal}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
