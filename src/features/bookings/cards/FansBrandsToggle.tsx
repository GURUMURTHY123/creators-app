import { cn } from '../../../components/ui/cn'

/**
 * Brands / Fans audience switch (3:4092). Fans is the only audience with a design, so Brands
 * is inert for now (disabled; there is no brands design to switch to).
 */
export function FansBrandsToggle() {
  return (
    <div
      role="group"
      aria-label="Audience"
      className="flex h-[43px] max-md:h-12 w-[165px] items-center justify-between rounded-[11.5px] border border-border-default bg-surface-raised px-[3.5px]"
    >
      <button
        type="button"
        aria-pressed={false}
        disabled
        className="px-[18px] max-md:h-11 text-[14px] leading-[18px] font-medium text-text-secondary"
      >
        Brands
      </button>
      <button
        type="button"
        aria-pressed
        className={cn(
          'h-[34px] max-md:h-11 w-[69px] rounded-[9px] bg-neutral-900 text-[14px] leading-[18px] font-semibold text-text-inverse',
        )}
      >
        Fans
      </button>
    </div>
  )
}
