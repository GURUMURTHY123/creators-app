import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Popover } from '../../../components/overlay/Popover'
import { cn } from '../../../components/ui/cn'
import { Icon } from '../../../components/ui/Icon'
import type { Slot } from '../../../api/types'
import {
  SLOT_STEP_MIN,
  adjustEnd,
  canAddSlot,
  endTimeOptions,
  endUsable,
  formatClock,
  startInUse,
  timeOptions,
  toMinutes,
} from './slots'

const ITEM_PITCH = 33
const LAST_START_MIN = 23 * 60

interface TimeOption {
  time: string
  disabled: boolean
  /** "In use" tag shown on times that sit inside another slot. */
  inUse: boolean
}

function TimeList({
  options,
  value,
  onPick,
}: {
  options: TimeOption[]
  value: string
  onPick: (t: string) => void
}) {
  const listRef = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const index = options.findIndex((o) => o.time === value)
    if (listRef.current && index >= 0)
      listRef.current.scrollTop = Math.max(0, index - 2) * ITEM_PITCH
  }, [options, value])

  // Focus moves into the list on open: the selected option, else the first enabled one.
  useEffect(() => {
    // After the popover has taken focus itself.
    const id = window.setTimeout(() => {
      const list = listRef.current
      const target =
        list?.querySelector<HTMLButtonElement>('button[aria-selected="true"]:not(:disabled)') ??
        list?.querySelector<HTMLButtonElement>('button:not(:disabled)')
      target?.focus({ preventScroll: true })
    }, 0)
    return () => window.clearTimeout(id)
  }, [])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'Home' && e.key !== 'End') return
    const items = [
      ...(listRef.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? []),
    ]
    if (items.length === 0) return
    e.preventDefault()
    const at = items.indexOf(document.activeElement as HTMLButtonElement)
    const next =
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? items.length - 1
          : e.key === 'ArrowDown'
            ? Math.min(items.length - 1, at + 1)
            : Math.max(0, at - 1)
    items[next]?.focus()
  }

  return (
    <>
      <div
        ref={listRef}
        role="presentation"
        onKeyDown={onKeyDown}
        className="h-[198px] overflow-y-auto [scrollbar-width:none]"
      >
        {options.map((o) => {
          const selected = o.time === value
          return (
            <button
              key={o.time}
              type="button"
              role="option"
              aria-selected={selected}
              disabled={o.disabled}
              onClick={() => onPick(o.time)}
              className={cn(
                'mb-0.5 flex h-[31px] max-md:h-11 w-full items-center rounded-[6px] px-2.5 text-left text-[13px] leading-[17px]',
                'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-neutral-900',
                o.disabled
                  ? 'cursor-not-allowed text-text-disabled'
                  : 'cursor-pointer text-neutral-900',
                selected && 'bg-surface-muted font-semibold',
              )}
            >
              {formatClock(o.time)}
              {o.inUse && (
                <span className="ml-auto text-[10px] leading-[13px] font-medium">In use</span>
              )}
              {selected && <Icon name="check" size={9.4} className="ml-auto text-neutral-900" />}
            </button>
          )
        })}
      </div>
      <hr className="mt-0 border-border-muted" />
      <p className="mt-[3px] px-0 text-[11px] leading-[14px] text-text-muted">
        Times already in your hours are greyed out.
      </p>
    </>
  )
}

interface TimeSelectProps {
  value: string
  options: TimeOption[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onPick: (time: string) => void
  label: string
  anchorRef: React.RefObject<HTMLButtonElement | null>
}

function TimeSelect({
  value,
  options,
  open,
  onOpenChange,
  onPick,
  label,
  anchorRef,
}: TimeSelectProps) {
  return (
    <>
      <button
        ref={anchorRef}
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => onOpenChange(!open)}
        className={cn(
          'flex h-8 max-md:h-11 w-[91px] cursor-pointer items-center justify-between rounded-[7.5px] bg-surface-raised pr-3 pl-2.5 text-[13px] leading-[17px] font-medium text-neutral-900',
          'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-900',
          open ? 'border-[1.5px] border-neutral-900 pl-[9.5px]' : 'border border-border-muted',
        )}
      >
        {formatClock(value)}
        <Icon name="caret-down" size={7.56} className="text-icon-secondary" />
      </button>
      <Popover
        anchor={anchorRef}
        open={open}
        onClose={() => onOpenChange(false)}
        placement="bottom-start"
        offset={46}
        role="listbox"
        aria-label={label}
        className="w-[190px] rounded-control! px-1.5 pt-1.5 pb-2.5"
      >
        <TimeList options={options} value={value} onPick={onPick} />
      </Popover>
    </>
  )
}

export interface TimeSlotEditorProps {
  /** Slots of the day excluding the one being edited. */
  others: Slot[]
  initial: Slot
  onSave: (slot: Slot) => void
  onCancel: () => void
  dayLabel: string
}

/** Inline "start – end" editor for a new or existing block (3:6140). */
export function TimeSlotEditor({
  others,
  initial,
  onSave,
  onCancel,
  dayLabel,
}: TimeSlotEditorProps) {
  const [slot, setSlot] = useState(initial)
  const [open, setOpen] = useState<'start' | 'end' | null>('start')
  const startRef = useRef<HTMLButtonElement>(null)
  const endRef = useRef<HTMLButtonElement>(null)
  const times = timeOptions(SLOT_STEP_MIN)
  const endTimes = endTimeOptions()

  const startOptions: TimeOption[] = times.map((time) => {
    const used = startInUse(others, time)
    const noEnd = !used && adjustEnd(others, time, slot.end) === null
    return { time, inUse: used, disabled: used || noEnd || toMinutes(time) > LAST_START_MIN }
  })
  const endOptions: TimeOption[] = endTimes.map((time) => {
    const usable = endUsable(others, slot.start, time)
    return { time, disabled: !usable, inUse: !usable && toMinutes(time) > toMinutes(slot.start) }
  })

  const pickStart = (start: string) => {
    const end = adjustEnd(others, start, slot.end)
    if (end) setSlot({ start, end })
    setOpen(null)
  }
  const pickEnd = (end: string) => {
    setSlot((s) => ({ ...s, end }))
    setOpen(null)
  }
  const valid = canAddSlot(others, slot)

  return (
    <div className="inline-flex items-center gap-[6.5px] rounded-control bg-surface-muted px-[6.5px] py-[5px]">
      <TimeSelect
        value={slot.start}
        options={startOptions}
        open={open === 'start'}
        onOpenChange={(o) => setOpen(o ? 'start' : null)}
        onPick={pickStart}
        label={`${dayLabel} start time`}
        anchorRef={startRef}
      />
      <span aria-hidden className="text-[13px] leading-[17px] text-text-secondary">
        –
      </span>
      <TimeSelect
        value={slot.end}
        options={endOptions}
        open={open === 'end'}
        onOpenChange={(o) => setOpen(o ? 'end' : null)}
        onPick={pickEnd}
        label={`${dayLabel} end time`}
        anchorRef={endRef}
      />
      <button
        type="button"
        aria-label="Save hours"
        disabled={!valid}
        onClick={() => onSave(slot)}
        className="flex size-7 max-md:size-11 cursor-pointer items-center justify-center rounded-[8px] bg-neutral-900 text-text-inverse disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        <Icon name="check" size={10.9} />
      </button>
      <button
        type="button"
        aria-label="Cancel"
        onClick={onCancel}
        className="flex size-[27px] max-md:size-11 cursor-pointer items-center justify-center rounded-[7.5px] border border-border-muted text-[11px] leading-[14px] font-medium text-text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        ✕
      </button>
    </div>
  )
}
