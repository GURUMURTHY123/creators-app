import type { ComponentProps } from 'react'
import { cn } from './cn'

export interface ChipProps extends ComponentProps<'button'> {
  selected?: boolean
}

/**
 * Selectable pill (decline reasons, 3:4641): 13/500, 12px inset, fully rounded.
 * Selected: #18171D fill, white text, 31px. Unselected: white, 1px #E2E0E6 stroke, 33px.
 */
export function Chip({ selected = false, className, type = 'button', ...rest }: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center rounded-full px-3 text-[13px] leading-[17px] font-medium whitespace-nowrap',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900',
        selected
          ? 'h-[31px] bg-neutral-900 text-text-inverse'
          : 'h-[33px] border border-border-default bg-surface-raised text-text-primary',
        className,
      )}
      {...rest}
    />
  )
}
