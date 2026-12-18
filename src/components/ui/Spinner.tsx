import { cn } from './cn'

export interface SpinnerProps {
  size?: number
  className?: string
  label?: string
}

/** Circular loading indicator drawn in currentColor. */
export function Spinner({ size = 16, className, label = 'Loading' }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn(
        'inline-block shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent',
        className,
      )}
      style={{ width: size, height: size }}
    />
  )
}
