import { cx } from '../lib/cx'

type Link = { label: string; href: string }

// The one section head: the h2 on the left line, one line under it, and an
// optional link on the right line, all on the same band.
export function SectionHead({
  title,
  description,
  link,
  className,
}: {
  title: string
  description?: string
  link?: Link
  className?: string
}) {
  return (
    <div className={cx('flex flex-wrap items-end justify-between gap-x-12 gap-y-4', className)}>
      <div className="max-w-[620px]">
        <h2 className="text-[30px] leading-[1.1] tracking-[-0.03em] sm:text-[48px]">{title}</h2>
        {description && <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.6] text-muted">{description}</p>}
      </div>
      {link && (
        <a
          href={link.href}
          {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
          className="link text-[16px] font-medium"
        >
          {link.label}
        </a>
      )}
    </div>
  )
}
