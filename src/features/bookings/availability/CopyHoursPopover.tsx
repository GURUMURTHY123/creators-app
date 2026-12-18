import { useState, type RefObject } from 'react'
import { Popover } from '../../../components/overlay/Popover'
import { Button } from '../../../components/ui/Button'
import { cn } from '../../../components/ui/cn'
import { Icon } from '../../../components/ui/Icon'
import { WEEKDAYS, type Weekday } from '../../../api/types'
import { DAY_LABEL, DAY_SHORT, daysMatching, formatSlots, type Weekly } from './slots'

export interface CopyHoursPopoverProps {
  anchor: RefObject<HTMLElement | null>
  from: Weekday | null
  weekly: Weekly
  onClose: () => void
  onCopy: (from: Weekday, to: Weekday[]) => void
}

function listDays(days: Weekday[]): string {
  const names = days.map((d) => DAY_SHORT[d])
  return names.length > 1
    ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
    : (names[0] ?? '')
}

function OptionBox({ state }: { state: 'on' | 'off' | 'same' }) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex size-[18px] shrink-0 items-center justify-center rounded-[5px]',
        state === 'on' && 'bg-neutral-900 text-text-inverse',
        state === 'off' &&
          'border border-border-strong bg-surface-raised peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-neutral-900',
        state === 'same' && 'border border-border-strong bg-surface-muted text-text-disabled',
      )}
    >
      {state !== 'off' && <Icon name="check" size={9.4} />}
    </span>
  )
}

/** Body of the popover; mounted fresh per source day so its selection starts from the default. */
function CopyHoursBody({
  from,
  weekly,
  onClose,
  onCopy,
}: {
  from: Weekday
  weekly: Weekly
  onClose: () => void
  onCopy: CopyHoursPopoverProps['onCopy']
}) {
  const same = daysMatching(weekly, from)
  const [picked, setPicked] = useState<Set<Weekday>>(
    () => new Set(WEEKDAYS.slice(0, 5).filter((d) => d !== from && !same.includes(d))),
  )
  const others = WEEKDAYS.filter((d) => d !== from)
  const count = picked.size

  const toggle = (day: Weekday) =>
    setPicked((prev) => {
      const next = new Set(prev)
      if (next.has(day)) next.delete(day)
      else next.add(day)
      return next
    })

  return (
    <>
      <h3 className="text-[14px] leading-[18px] font-semibold text-neutral-900">
        Copy {DAY_LABEL[from]}’s hours to
      </h3>
      <p className="mt-2.5 text-[12px] leading-4 text-text-secondary">
        {formatSlots(weekly[from])}
      </p>
      {same.length > 0 && (
        <p className="mt-2.5 rounded-field bg-surface-muted px-2.5 py-2 text-[12px] leading-4 text-text-primary">
          {listDays(same)} already {same.length > 1 ? 'have' : 'has'} these hours — nothing to copy
          there.
        </p>
      )}
      <div className="mt-3.5 flex flex-col gap-[18px]">
        {others.map((day) => {
          const isSame = same.includes(day)
          const turnsOn = weekly[day].length === 0
          const checked = picked.has(day)
          return (
            <label
              key={day}
              className={cn(
                'flex h-[18px] items-center gap-2.5 max-md:min-h-11',
                isSame ? 'cursor-default' : 'cursor-pointer',
              )}
            >
              <input
                type="checkbox"
                className="peer sr-only"
                disabled={isSame}
                checked={isSame || checked}
                onChange={() => toggle(day)}
              />
              <OptionBox state={isSame ? 'same' : checked ? 'on' : 'off'} />
              <span
                className={cn(
                  'text-[13px] leading-[17px] font-medium',
                  isSame ? 'text-text-muted' : 'text-text-primary',
                )}
              >
                {DAY_LABEL[day]}
              </span>
              {(isSame || turnsOn) && (
                <span className="ml-auto text-[11px] leading-[14px] font-medium text-text-muted">
                  {isSame ? 'Same hours' : 'Turns it on'}
                </span>
              )}
            </label>
          )
        })}
      </div>
      <p className="mt-3.5 text-[11px] leading-[14px] text-text-muted">
        Replaces the hours on the days you pick.
      </p>
      <div className="mt-2.5 flex items-start justify-end gap-2">
        <Button variant="secondary" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="primary"
          size="sm"
          disabled={count === 0}
          onClick={() => {
            onCopy(from, [...picked])
            onClose()
          }}
        >
          {count === 0
            ? 'Copy'
            : count === 1
              ? `Copy to ${DAY_LABEL[[...picked][0] as Weekday]}`
              : `Copy to ${count} days`}
        </Button>
      </div>
    </>
  )
}

/** "Copy Monday's hours to" popover (3:5893, 3:6744). */
export function CopyHoursPopover({ anchor, from, weekly, onClose, onCopy }: CopyHoursPopoverProps) {
  return (
    <Popover
      anchor={anchor}
      open={from !== null}
      onClose={onClose}
      placement="bottom-end"
      offset={40}
      aria-label="Copy hours"
      className="w-[280px] p-4"
    >
      {from && (
        <CopyHoursBody key={from} from={from} weekly={weekly} onClose={onClose} onCopy={onCopy} />
      )}
    </Popover>
  )
}
