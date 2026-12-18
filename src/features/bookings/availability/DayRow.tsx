import { useState } from 'react'
import type { Slot, Weekday } from '../../../api/types'
import { Checkbox } from '../../../components/ui/Checkbox'
import { cn } from '../../../components/ui/cn'
import { TimeSlotEditor } from './TimeSlotDropdown'
import { DAY_LABEL, DEFAULT_SLOT, formatSlot, sortSlots, suggestSlot } from './slots'

export interface DayRowProps {
  day: Weekday
  slots: Slot[]
  onChange: (slots: Slot[]) => void
  copyOpen: boolean
  onCopy: (anchor: HTMLElement) => void
}

interface Editing {
  /** Index of the slot being edited, or null for a new block. */
  index: number | null
  initial: Slot
}

/** One weekday of the weekly hours card: toggle, time blocks, + add and Copy (3:6514, 3:6140). */
export function DayRow({ day, slots, onChange, copyOpen, onCopy }: DayRowProps) {
  const [editing, setEditing] = useState<Editing | null>(null)
  const on = slots.length > 0
  const label = DAY_LABEL[day]
  const suggestion = suggestSlot(slots)

  const toggle = (checked: boolean) => {
    setEditing(null)
    onChange(checked ? [{ ...DEFAULT_SLOT }] : [])
  }

  const commit = (slot: Slot) => {
    if (!editing) return
    const next = slots.filter((_, i) => i !== editing.index)
    onChange(sortSlots([...next, slot]))
    setEditing(null)
  }

  return (
    <div className="flex items-center max-md:flex-wrap border-b border-border-muted pt-[13px] pb-3 last:border-b-0 last:pb-0">
      <div className="flex w-[152px] shrink-0 items-center max-md:flex-1">
        <Checkbox
          size="md"
          checked={on}
          onChange={toggle}
          label={label}
          labelClassName={cn(
            'leading-[18px]',
            on ? 'font-semibold text-neutral-900' : 'font-medium text-text-muted',
          )}
          className="w-full items-center! gap-4! max-md:min-h-11"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col items-start gap-[8.5px] max-md:order-3 max-md:basis-full max-md:pb-1">
        {on ? (
          <>
            <div className="flex flex-wrap items-center gap-[9px]">
              {slots.map((slot, i) => (
                <button
                  key={`${slot.start}-${slot.end}`}
                  type="button"
                  aria-label={`Edit ${label} hours ${formatSlot(slot)}`}
                  onClick={() => setEditing({ index: i, initial: slot })}
                  className="h-8 max-md:h-11 cursor-pointer rounded-[7.5px] border border-border-strong bg-surface-raised px-[11.5px] text-[13px] leading-[17px] font-medium whitespace-nowrap text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
                >
                  {formatSlot(slot)}
                </button>
              ))}
              <button
                type="button"
                aria-label={`Add hours to ${label}`}
                disabled={!suggestion}
                onClick={() => suggestion && setEditing({ index: null, initial: suggestion })}
                className="flex size-[29px] max-md:size-11 cursor-pointer items-center justify-center rounded-[7.5px] border border-border-muted text-[16px] leading-[21px] font-medium text-text-primary disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
              >
                +
              </button>
            </div>
            {editing && (
              <TimeSlotEditor
                key={`${editing.index}-${editing.initial.start}`}
                dayLabel={label}
                others={slots.filter((_, i) => i !== editing.index)}
                initial={editing.initial}
                onSave={commit}
                onCancel={() => setEditing(null)}
              />
            )}
          </>
        ) : (
          <span className="text-[13px] leading-[17px] text-text-muted">Unavailable</span>
        )}
      </div>

      <button
        type="button"
        disabled={!on}
        aria-haspopup="dialog"
        aria-expanded={copyOpen}
        aria-label={`Copy ${label} hours to other days`}
        onClick={(e) => onCopy(e.currentTarget)}
        className={cn(
          on ? 'h-8' : 'h-4',
          'max-md:h-11 max-md:min-w-11',
          'shrink-0 self-center text-[12px] leading-4 font-medium disabled:cursor-default',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900',
          copyOpen ? 'font-semibold text-neutral-900' : 'text-text-muted',
          on && 'cursor-pointer',
        )}
      >
        Copy
      </button>
    </div>
  )
}
