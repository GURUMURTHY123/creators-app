import { cn } from './cn'
import { Icon } from './Icon'

export interface FieldMessageProps {
  id?: string
  children: string
  tone: 'error' | 'helper'
  /** Overrides the default 8px top gap (e.g. mt-6 under the OTP row). */
  className?: string
}

/** Warning icon + Inter 12 message under a field (1:2686, 1:2606, 1:2626): 8px below the field, 7px gap. */
export function FieldMessage({ id, children, tone, className }: FieldMessageProps) {
  return (
    <p
      id={id}
      role={tone === 'error' ? 'alert' : undefined}
      className={cn(
        tone === 'error'
          ? 'flex items-center gap-[7px] font-inter text-caption text-danger'
          : 'font-inter text-caption text-text-secondary',
        className ?? 'mt-2',
      )}
    >
      {tone === 'error' && <Icon name="warning" className="text-text-primary" />}
      {children}
    </p>
  )
}
