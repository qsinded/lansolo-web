import { cx } from '../lib/cx'

// The mark: a camera in a small blue tile, flat, no gradient or glow.
export function LogoMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cx('grid size-7 shrink-0 place-items-center rounded-sm bg-accent', className)}>
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="6" width="11" height="9" rx="2" />
        <circle cx="8.5" cy="10.5" r="2" />
        <path d="M14 9.5 20 7v8l-6-2.5" />
      </svg>
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      className={cx(
        'inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-[18px] leading-none text-ink sm:text-[20px]',
        className,
      )}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span>LAN SOLO TECH</span>
        <span className="mt-1 whitespace-nowrap text-[11px] font-medium tracking-[0.08em] text-faint">
          SALES AND SERVICE
        </span>
      </span>
    </a>
  )
}
