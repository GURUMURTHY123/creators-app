import { useId, type ReactNode } from 'react'
import { cn } from './cn'
import { Icon } from './Icon'

export interface CheckboxProps {
  checked: boolean
  onChange: (checked: boolean) => void
  /** sm = 18px (3:4641 modal, 3:5893 popover); md = 20px (3:5893 weekly hours). */
  size?: 'sm' | 'md'
  label?: ReactNode
  description?: ReactNode
  disabled?: boolean
  className?: string
  labelClassName?: string
  /** Accessible name when there is no visible label. */
  'aria-label'?: string
}

const BOX = {
  // Checked: #18171D fill, radius 5, white check. Unchecked: white, #D8D5CF stroke.
  sm: { box: 'size-[18px] rounded-[5px]', unchecked: 'border', check: 9.4 },
  md: { box: 'size-5 rounded-[5px]', unchecked: 'border-[1.5px]', check: 10.2 },
}

export function Checkbox({
  checked,
  onChange,
  size = 'sm',
  label,
  description,
  disabled,
  className,
  labelClassName,
  'aria-label': ariaLabel,
}: CheckboxProps) {
  const id = useId()
  const s = BOX[size]
  return (
    <label
      htmlFor={id}
      className={cn(
        'inline-flex cursor-pointer items-start gap-2.5',
        disabled && 'cursor-not-allowed opacity-60',
        className,
      )}
    >
      <input
        id={id}
        type="checkbox"
        className="peer sr-only"
        checked={checked}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span
        aria-hidden
        className={cn(
          'flex shrink-0 items-center justify-center text-text-inverse peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-neutral-900',
          s.box,
          checked ? 'bg-neutral-900' : cn('border-border-strong bg-surface-raised', s.unchecked),
        )}
      >
        {checked && <Icon name="check" size={s.check} />}
      </span>
      {(label || description) && (
        <span className="flex flex-col">
          {label && <span className={cn('text-[14px] leading-[18px] font-medium text-neutral-900', labelClassName)}>{label}</span>}
          {description && <span className="mt-0.5 text-caption text-text-secondary">{description}</span>}
        </span>
      )}
    </label>
  )
}
