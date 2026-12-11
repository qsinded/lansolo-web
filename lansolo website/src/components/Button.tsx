import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { cx } from '../lib/cx'

type Variant = 'primary' | 'secondary' | 'link'
type Size = 'md' | 'lg'

// One button family: 44px (48 for the big ones), soft 8px radius, 16px label.
const base =
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm text-[16px] font-medium transition-[background-color,border-color,color,transform] duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0'

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-accent-ink hover:bg-[#1a4db3]',
  secondary: 'border border-ink/25 text-ink hover:border-ink/60 hover:bg-ink/[0.04]',
  link: 'link h-auto px-0',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-6',
  lg: 'h-12 px-7',
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode }
type ButtonProps =
  | (Common & { href: string } & ComponentPropsWithoutRef<'a'>)
  | (Common & { href?: undefined } & ComponentPropsWithoutRef<'button'>)

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children, ...rest } = props
  const classes = cx(base, variants[variant], sizes[size], className)
  if ('href' in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as ComponentPropsWithoutRef<'a'>)}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...(rest as ComponentPropsWithoutRef<'button'>)}>
      {children}
    </button>
  )
}
