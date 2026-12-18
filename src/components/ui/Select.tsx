import { forwardRef, type ReactNode, type SelectHTMLAttributes } from 'react'
import { cn } from './cn'
import { Icon, type IconName } from './Icon'

export interface SelectOption {
  value: string
  label: ReactNode
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  options: SelectOption[]
  /**
   * outline = timezone picker (3:5893): 39px incl. 1px #E6E3DE stroke, radius 10, 16px inset.
   * filled = booking-rule select (3:5893): 31px, #F3F2F0, radius 8, 10px inset.
   */
  variant?: 'outline' | 'filled'
  icon?: IconName
  wrapperClassName?: string
}

const VARIANT = {
  outline: {
    box: 'h-[39px] rounded-control border border-border-muted bg-surface-raised text-text-primary',
    pad: 'pl-[15px] pr-[34px]',
    padIcon: 'pl-[36px] pr-[34px]',
    caret: 8.25,
    caretPos: 'right-[17px]',
  },
  filled: {
    box: 'h-[31px] rounded-field bg-surface-muted text-neutral-900',
    pad: 'pl-2.5 pr-[28px]',
    padIcon: 'pl-8 pr-[28px]',
    caret: 7.56,
    caretPos: 'right-3',
  },
}

/** Native select styled as the Figma dropdown pill (13/500 text, #5F5F69 caret). */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { options, variant = 'outline', icon, wrapperClassName, className, ...rest },
  ref,
) {
  const v = VARIANT[variant]
  return (
    <div className={cn('relative inline-flex', wrapperClassName)}>
      {icon && (
        <Icon
          name={icon}
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-icon-secondary"
        />
      )}
      <select
        ref={ref}
        className={cn(
          'w-full cursor-pointer appearance-none max-md:min-h-11 text-[13px] leading-[17px] font-medium outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900',
          v.box,
          icon ? v.padIcon : v.pad,
          className,
        )}
        {...rest}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <Icon
        name="caret-down"
        size={v.caret}
        className={cn('pointer-events-none absolute top-1/2 -translate-y-1/2 text-icon-secondary', v.caretPos)}
      />
    </div>
  )
})
