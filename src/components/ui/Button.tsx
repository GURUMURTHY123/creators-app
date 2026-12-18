import type { ButtonHTMLAttributes } from 'react'
import { cn } from './cn'
import { Icon, type IconName } from './Icon'
import { Spinner } from './Spinner'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'social'
  | 'ghost'
  | 'dark'
  | 'danger'
  | 'danger-outline'
/** lg = auth card (48px, 1:1527); md = dashboard header/modal (40px, 3:4641); sm = card actions (33px, 3:3860). */
export type ButtonSize = 'lg' | 'md' | 'sm'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: ButtonVariant
  size?: ButtonSize
  icon?: IconName
  iconRight?: IconName
  loading?: boolean
}

// Filled heights come straight from the frames. Bordered buttons are drawn with a 1px stroke
// outside the same filled box, so they are 2px taller (Decline 35 vs Accept 33; Cancel 42 vs 40).
const SIZE: Record<ButtonSize, { filled: string; bordered: string; text: string; pad: string; gap: string; radius: string }> = {
  lg: { filled: 'h-12', bordered: 'h-[50px]', text: 'text-label', pad: 'px-4', gap: 'gap-2', radius: 'rounded-field' },
  md: { filled: 'h-10', bordered: 'h-[42px]', text: 'text-[14px] leading-[18px] font-semibold', pad: 'px-[18px]', gap: 'gap-2', radius: 'rounded-control' },
  sm: { filled: 'h-[33px]', bordered: 'h-[35px]', text: 'text-[13px] leading-[17px] font-semibold', pad: 'px-[14px]', gap: 'gap-1.5', radius: 'rounded-control' },
}

const BORDERED: ReadonlySet<ButtonVariant> = new Set(['secondary', 'danger-outline'])

const VARIANT: Record<ButtonVariant, string> = {
  primary: 'bg-neutral-900 text-text-inverse',
  secondary: 'border border-border-default bg-surface-raised text-neutral-900',
  danger: 'bg-danger-action text-text-inverse',
  'danger-outline': 'border border-danger-action bg-surface-raised text-danger-action',
  dark: 'bg-neutral-800 text-text-on-dark',
  ghost: 'bg-transparent text-neutral-900',
  // Social sign-in (1:1527): 42px incl. 1px stroke, radius 12, #FAFAF8 fill, 16/600 #353241.
  social:
    'h-[42px] w-full rounded-segment border border-border-default bg-action-secondary text-label text-text-primary gap-2.5',
}

export function Button({
  variant,
  size = 'md',
  icon,
  iconRight,
  loading = false,
  disabled,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const s = SIZE[size]
  const isDisabled = disabled || loading
  const geometry =
    variant === 'social'
      ? 'px-4 max-md:min-h-11'
      : variant === 'ghost'
        ? cn(s.text, s.gap, 'h-auto p-0')
        : cn(BORDERED.has(variant) ? s.bordered : s.filled, 'max-md:min-h-11', s.pad, s.gap, s.radius, s.text)

  // Disabled filled buttons: auth (#E6E6E8 / #A6A6AD, 1:1527) vs dashboard (#ECEAE7 / #A09FA8, 3:7215).
  const disabledLook =
    variant === 'ghost'
      ? 'disabled:opacity-50'
      : size === 'lg'
        ? 'disabled:border-transparent disabled:bg-disabled-auth-bg disabled:text-disabled-auth-text'
        : 'disabled:border-transparent disabled:bg-disabled-bg disabled:text-disabled-text'

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap select-none transition-colors disabled:cursor-not-allowed',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900',
        VARIANT[variant],
        geometry,
        disabledLook,
        className,
      )}
      {...rest}
    >
      {loading ? (
        <Spinner size={size === 'sm' ? 14 : 16} />
      ) : (
        icon && <Icon name={icon} className={variant === 'social' ? 'text-black' : undefined} />
      )}
      {children}
      {iconRight && <Icon name={iconRight} />}
    </button>
  )
}
