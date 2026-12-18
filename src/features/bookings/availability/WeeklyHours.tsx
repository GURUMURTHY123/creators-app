import { useRef, useState } from 'react'
import { WEEKDAYS, type Slot, type Weekday } from '../../../api/types'
import { DayRow } from './DayRow'
import { CopyHoursPopover } from './CopyHoursPopover'
import { Icon } from '../../../components/ui/Icon'
import { copyDay, type Weekly } from './slots'

export interface WeeklyHoursProps {
  weekly: Weekly
  onChange: (weekly: Weekly) => void
}

export function WeeklyHours({ weekly, onChange }: WeeklyHoursProps) {
  const [copyFrom, setCopyFrom] = useState<Weekday | null>(null)
  const copyAnchor = useRef<HTMLElement | null>(null)

  const setDay = (day: Weekday, slots: Slot[]) => onChange({ ...weekly, [day]: slots })

  return (
    <section className="min-w-0 rounded-[14px] border border-border-muted p-4 md:p-6">
      <h2 className="text-[16px] leading-[21px] font-semibold text-neutral-900">Weekly hours</h2>
      <p className="mt-[4.4px] max-w-[654px] text-[13px] leading-[17.5px] text-text-secondary">
        Set when you’re free. Fans and brands book from these hours — you approve every request.
        Brand calls follow your AI agent’s hours while it’s on.
      </p>
      <div className="mt-[18px]">
        {WEEKDAYS.map((day) => (
          <DayRow
            key={day}
            day={day}
            slots={weekly[day]}
            onChange={(slots) => setDay(day, slots)}
            copyOpen={copyFrom === day}
            onCopy={(anchor) => {
              copyAnchor.current = anchor
              setCopyFrom(day)
            }}
          />
        ))}
      </div>
      <div className="mt-[31px] flex items-start gap-3 rounded-control bg-surface-sunken px-[15px] pt-[13px] pb-[13px] text-[12px] leading-[17px] text-text-primary">
        <Icon name="shield" size={10.9} className="mt-[3px] shrink-0 text-icon-primary" />
        <p>
          Changes to your hours only apply to new bookings — calls already booked won’t change.
          Every request needs your approval, and unanswered requests expire after 48h or 2h before
          the call.
        </p>
      </div>
      <CopyHoursPopover
        anchor={copyAnchor}
        from={copyFrom}
        weekly={weekly}
        onClose={() => setCopyFrom(null)}
        onCopy={(from, to) => onChange(copyDay(weekly, from, to))}
      />
    </section>
  )
}
