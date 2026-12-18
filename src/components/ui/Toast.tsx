import { cn } from './cn'
import { Icon } from './Icon'

export interface ToastProps {
  message: string
  action?: { label: string; onClick: () => void }
  /** success = #2E9260 (3:7215); success-alt = #1A9E58 (3:4414, with Undo). */
  tone?: 'success' | 'success-alt'
  className?: string
}

/**
 * Toast pill: 41px tall, radius 12, 18px inset, white check (12.5×9) + 13/500 white text,
 * action 13/700, shadow 0 8 24 rgba(0,0,0,.25). Position it with `className`
 * (frames: centred, 32px above the bottom edge).
 */
export function Toast({ message, action, tone = 'success', className }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'inline-flex h-[41px] items-center gap-3.5 rounded-segment pr-[17px] pl-[18px] text-[13px] leading-[17px] font-medium text-text-inverse shadow-toast',
        tone === 'success' ? 'bg-success-toast' : 'bg-success-toast-alt',
        className,
      )}
    >
      <Icon name="check" size={12.5} />
      <span className="whitespace-nowrap">{message}</span>
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="-ml-[1px] cursor-pointer font-bold underline-offset-2 hover:underline"
        >
          {action.label}
        </button>
      )}
    </div>
  )
}
