import type { ReactNode } from 'react'
import { cn } from './cn'
import { Icon, type IconName } from './Icon'

export type BadgeTone = 'count' | 'alert' | 'warning' | 'neutral' | 'white' | 'dark'

export interface BadgeProps {
  tone: BadgeTone
  /** sm = 22px pill, 11/500 (3:3860 chips); md = 28px pill, 12/500 ("Starts in 2h 15m"). */
  size?: 'sm' | 'md'
  icon?: IconName
  children: ReactNode
  className?: string
}

const TONE: Record<BadgeTone, string> = {
  // Section count, e.g. "NEEDS YOUR RESPONSE 2": 22×18, #F5F6F9, 11/600 #18171D.
  count: 'h-[18px] min-w-[22px] px-[7px] bg-surface-sunken text-[11px] leading-[14px] font-semibold text-neutral-900',
  // Sidebar alert, e.g. Brands & Work "3": 18×18, #E5484D, 12 white.
  alert: 'size-[18px] bg-alert text-caption text-text-inverse',
  warning: 'bg-warning-50 text-warning-700',
  neutral: 'bg-surface-sunken text-text-primary',
  white: 'bg-surface-raised text-text-primary',
  dark: 'bg-neutral-800 text-text-on-dark',
}

const SIZE = {
  sm: 'h-[22px] text-[11px] leading-[14px] font-medium',
  md: 'h-7 px-[11px] text-caption font-medium',
}

export function Badge({ tone, size = 'sm', icon, children, className }: BadgeProps) {
  const fixed = tone === 'count' || tone === 'alert'
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full whitespace-nowrap',
        !fixed && SIZE[size],
        !fixed && (tone === 'white' ? 'gap-1.5' : 'gap-[7px]'),
        // sm pills: 10px inset; with a leading icon the icon sits 11px from the left edge (3:3860).
        !fixed && size === 'sm' && (icon ? 'pr-2.5 pl-[11px]' : 'px-2.5'),
        TONE[tone],
        className,
      )}
    >
      {icon && <Icon name={icon} />}
      {children}
    </span>
  )
}
