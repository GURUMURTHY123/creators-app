import { useRef, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from './cn'
import { Icon, type IconName } from './Icon'

export interface TabItem<T extends string> {
  value: T
  label: ReactNode
  icon?: IconName
}

export interface TabsProps<T extends string> {
  items: TabItem<T>[]
  value: T
  onChange: (value: T) => void
  /** md = Brands/Fans toggle (3:4641, 34px tabs); lg = Availability/Pricing (3:7424, 36px tabs with icons). */
  size?: 'md' | 'lg'
  'aria-label'?: string
  className?: string
}

/**
 * Segmented tabs: white container, 1px #E2E0E6 stroke, radius 12, 4px inset and gap.
 * Active tab #18171D, radius 9, white 14/600; inactive #5F5F69 14/500.
 */
export function Tabs<T extends string>({
  items,
  value,
  onChange,
  size = 'md',
  'aria-label': ariaLabel,
  className,
}: TabsProps<T>) {
  const refs = useRef<Array<HTMLButtonElement | null>>([])

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!delta) return
    e.preventDefault()
    const next = (index + delta + items.length) % items.length
    const item = items[next]
    if (!item) return
    onChange(item.value)
    refs.current[next]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex gap-1 rounded-segment border border-border-default bg-surface-raised p-1',
        className,
      )}
    >
      {items.map((item, i) => {
        const active = item.value === value
        return (
          <button
            key={item.value}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(item.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              'inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-tab text-[14px] leading-[18px] whitespace-nowrap',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900',
              size === 'md' ? 'h-[34px] px-[18px]' : 'h-9 px-5',
              'max-md:min-h-11',
              active ? 'bg-neutral-900 font-semibold text-text-inverse' : 'font-medium text-text-secondary',
            )}
          >
            {item.icon && <Icon name={item.icon} size={12.2} />}
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
