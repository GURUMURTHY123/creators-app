import type { DateRange } from '../../../api/types'
import { Button } from '../../../components/ui/Button'
import { dayNumber, monthShort } from './dates'

function rangeParts(r: DateRange): { top: string; bottom: string } {
  const sameMonth = r.start.slice(0, 7) === r.end.slice(0, 7)
  const top = monthShort(r.start).toUpperCase()
  if (r.start === r.end) return { top, bottom: String(dayNumber(r.start)) }
  if (sameMonth) return { top, bottom: `${dayNumber(r.start)}–${dayNumber(r.end)}` }
  return {
    top: `${top}–${monthShort(r.end).toUpperCase()}`,
    bottom: `${dayNumber(r.start)}–${dayNumber(r.end)}`,
  }
}

export interface UnavailableDaysProps {
  ranges: DateRange[]
  onRemove: (id: string) => void
  onAdd: () => void
}

/** "Unavailable days" card (3:6514). */
export function UnavailableDays({ ranges, onRemove, onAdd }: UnavailableDaysProps) {
  return (
    <section className="rounded-[14px] border border-border-muted p-5">
      <h2 className="text-[15px] leading-[19px] font-semibold text-neutral-900">
        Unavailable days
      </h2>
      <p className="mt-[13px] max-w-[318px] text-[12px] leading-4 text-text-secondary">
        No one can book you on these days. If your AI agent is on, it still takes brand calls.
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {ranges.map((r) => {
          const p = rangeParts(r)
          return (
            <li
              key={r.id}
              className="flex h-[55px] items-center gap-[13.5px] rounded-control bg-surface-muted pr-[13px] pl-[13.5px]"
            >
              <div className="text-center">
                <div className="text-[10px] leading-[13px] font-semibold text-text-muted">
                  {p.top}
                </div>
                <div className="text-[15px] leading-[19px] font-semibold whitespace-nowrap text-neutral-900">
                  {p.bottom}
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] leading-[17px] font-semibold text-neutral-900">
                  {r.reason || 'Unavailable'}
                </div>
                <div className="mt-0.5 text-[12px] leading-4 text-text-secondary">
                  Unavailable all day
                </div>
              </div>
              <button
                type="button"
                aria-label={`Remove ${r.reason || 'unavailable days'}`}
                onClick={() => onRemove(r.id)}
                className="flex size-6 max-md:size-11 cursor-pointer items-center justify-center text-[12px] leading-4 text-text-muted focus-visible:outline-2 focus-visible:outline-neutral-900"
              >
                ✕
              </button>
            </li>
          )
        })}
      </ul>
      <Button variant="secondary" size="sm" className="mt-3 h-[34px]! w-full" onClick={onAdd}>
        Add unavailable days
      </Button>
    </section>
  )
}
