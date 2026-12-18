import { useState } from 'react'
import type { DateRange } from '../../../api/types'
import { Modal } from '../../../components/overlay/Modal'
import { Button } from '../../../components/ui/Button'
import { cn } from '../../../components/ui/cn'
import { Icon } from '../../../components/ui/Icon'
import { dayKey, formatDay, formatTime } from '../format'
import { useDashboard } from '../queries'
import { useNow } from '../useNow'
import { dayNumber, daysBetween, formatLong, monthCells, monthShort, monthTitle } from './dates'

const WEEKDAY_HEADS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']

interface Selection {
  start: string
  end: string | null
}

interface CalendarProps {
  year: number
  month: number
  minMonth: { year: number; month: number }
  onMonth: (year: number, month: number) => void
  today: string
  blocked: DateRange[]
  selection: Selection | null
  onPick: (iso: string) => void
}

function Calendar({
  year,
  month,
  minMonth,
  onMonth,
  today,
  blocked,
  selection,
  onPick,
}: CalendarProps) {
  const cells = monthCells(year, month)
  const first = selection?.start
  const last = selection?.end ?? selection?.start
  const atMin = year === minMonth.year && month === minMonth.month
  const step = (delta: number) => {
    const d = new Date(Date.UTC(year, month + delta, 1))
    onMonth(d.getUTCFullYear(), d.getUTCMonth())
  }
  const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`
  const notes = blocked.filter(
    (r) => r.start.slice(0, 7) <= monthKey && r.end.slice(0, 7) >= monthKey,
  )

  return (
    <div className="rounded-[12px] border border-border-muted px-[15.5px] pt-4 pb-4">
      <div className="flex h-[18px] items-center justify-between px-1">
        <button
          type="button"
          aria-label="Previous month"
          disabled={atMin}
          onClick={() => step(-1)}
          className="-my-1.5 flex size-6 max-md:size-11 cursor-pointer items-center justify-center text-icon-secondary disabled:cursor-default disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-neutral-900"
        >
          <Icon name="caret-left" />
        </button>
        <div
          aria-live="polite"
          className="text-[14px] leading-[18px] font-semibold text-neutral-900"
        >
          {monthTitle(year, month)}
        </div>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => step(1)}
          className="-my-1.5 flex size-6 max-md:size-11 cursor-pointer items-center justify-center text-icon-secondary focus-visible:outline-2 focus-visible:outline-neutral-900"
        >
          <Icon name="caret-right" />
        </button>
      </div>
      <div className="mt-[11px] grid grid-cols-7 text-center text-[11px] leading-[14px] font-medium text-text-muted">
        {WEEKDAY_HEADS.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div
        role="group"
        aria-label={monthTitle(year, month)}
        className="mt-[11px] grid grid-cols-7 gap-y-1.5"
      >
        {cells.map((iso, i) => {
          if (!iso) return <span key={`pad-${i}`} />
          const past = iso < today
          const off = blocked.find((r) => iso >= r.start && iso <= r.end)
          const disabled = past || !!off
          const inRange = first && last && iso >= first && iso <= last
          const isStart = iso === first
          const isEnd = iso === last
          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              aria-pressed={inRange ? true : undefined}
              aria-label={formatLong(iso)}
              onClick={() => onPick(iso)}
              className={cn(
                'h-9 max-md:h-11 text-[13px] leading-[17px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-neutral-900',
                disabled ? 'cursor-default' : 'cursor-pointer',
                past && 'text-text-disabled',
                off && !past && 'text-text-muted',
                !disabled && !inRange && 'text-neutral-900 hover:rounded-lg hover:bg-surface-muted',
                inRange && 'font-semibold',
                inRange && (isStart || isEnd) && 'bg-neutral-900 text-text-inverse',
                inRange && !isStart && !isEnd && 'bg-border-default text-neutral-900',
                isStart && 'rounded-l-lg',
                isEnd && 'rounded-r-lg',
              )}
            >
              {dayNumber(iso)}
            </button>
          )
        })}
      </div>
      {notes.map((r) => (
        <p key={r.id} className="mt-1.5 text-[11px] leading-[14px] text-text-muted">
          {monthShort(r.start)} {dayNumber(r.start)}
          {r.start === r.end ? '' : `–${dayNumber(r.end)}`} is already unavailable
          {r.reason ? ` (${r.reason})` : ''}
        </p>
      ))}
    </div>
  )
}

export interface UnavailableDaysModalProps {
  open: boolean
  onClose: () => void
  existing: DateRange[]
  onAdd: (range: Omit<DateRange, 'id'>) => void
}

function ModalBody({ onClose, existing, onAdd }: Omit<UnavailableDaysModalProps, 'open'>) {
  const now = useNow()
  const today = dayKey(now)
  const [year, setYear] = useState(() => Number(today.slice(0, 4)))
  const [month, setMonth] = useState(() => Number(today.slice(5, 7)) - 1)
  const [selection, setSelection] = useState<Selection | null>(null)
  const [note, setNote] = useState('')
  const { data: dashboard } = useDashboard()

  const minMonth = { year: Number(today.slice(0, 4)), month: Number(today.slice(5, 7)) - 1 }

  const pick = (iso: string) => {
    setSelection((cur) => {
      if (!cur || cur.end) return { start: iso, end: null }
      const [a, b] = iso < cur.start ? [iso, cur.start] : [cur.start, iso]
      // A range may not swallow a day that is already unavailable: restart from the clicked day.
      if (existing.some((r) => r.start <= b && r.end >= a)) return { start: iso, end: null }
      return { start: a, end: b }
    })
  }

  const start = selection?.start
  const end = selection?.end ?? selection?.start
  const days = start && end ? daysBetween(start, end) : 0
  const conflicts =
    start && end
      ? (dashboard?.upcoming ?? []).filter((c) => {
          const k = dayKey(c.startsAt)
          return c.status === 'upcoming' && k >= start && k <= end
        })
      : []

  return (
    <>
      <p className="mt-[5px] text-[13px] leading-[17px] text-text-secondary">
        Pick the days you’re not available. No one can book you on these days.
      </p>
      <div className="mt-[16.5px]">
        <Calendar
          year={year}
          month={month}
          minMonth={minMonth}
          onMonth={(y, m) => {
            setYear(y)
            setMonth(m)
          }}
          today={today}
          blocked={existing}
          selection={selection}
          onPick={pick}
        />
      </div>
      {start && end && (
        <div className="mt-[18px] flex h-[37px] items-center gap-2.5 rounded-control bg-surface-muted px-[13.75px] text-[13px] leading-[17px] font-semibold text-neutral-900">
          <Icon name="calendar" size={11.4} className="text-icon-primary" />
          {start === end ? formatLong(start) : `${formatLong(start)} – ${formatLong(end)}`} · {days}{' '}
          {days === 1 ? 'day' : 'days'} unavailable
        </div>
      )}
      <label className="mt-[18px] block">
        <span className="block text-[12px] leading-4 font-semibold text-text-primary">
          Note for yourself (optional)
        </span>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={60}
          className="mt-1.5 h-10 w-full rounded-control border border-border-muted bg-surface-raised px-3 text-[14px] leading-[18px] text-neutral-900 outline-none focus-visible:border-neutral-900"
        />
      </label>
      {conflicts.length > 0 && (
        <div className="mt-[18px] rounded-[12px] bg-warning-50 px-4 pt-3.5 pb-[15px] text-warning-700">
          <div className="flex items-center gap-[9px] text-[13px] leading-[17px] font-semibold">
            <Icon name="warning" size={12.3} />
            {conflicts.length} booked {conflicts.length === 1 ? 'call falls' : 'calls fall'} on
            these days
          </div>
          <ul className="mt-2.5 flex flex-col gap-2.5">
            {conflicts.map((c) => (
              <li key={c.id} className="flex items-baseline gap-2">
                <span className="text-[13px] leading-[17px] font-semibold text-neutral-900">
                  {c.name}
                </span>
                <span className="text-[12px] leading-4 text-text-secondary">
                  {formatDay(c.startsAt)} · {formatTime(c.startsAt)} ·{' '}
                  {c.type === 'video' ? 'Video' : 'Voice'}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-[11px] text-[13px] leading-[18px]">
            These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get
            your booking link to pick another time.
          </p>
        </div>
      )}
      <div className="mt-[18px] flex items-start justify-end gap-2.5">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="primary"
          disabled={!start || !end}
          onClick={() => {
            if (!start || !end) return
            onAdd({ start, end, reason: note.trim() })
            onClose()
          }}
        >
          Add unavailable days
        </Button>
      </div>
    </>
  )
}

/** "Add unavailable days" modal with its date-range picker (3:7970). */
export function UnavailableDaysModal({
  open,
  onClose,
  existing,
  onAdd,
}: UnavailableDaysModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add unavailable days"
      titleClassName="text-[20px] leading-[26px]"
      closeClassName="top-[26px]!"
      width={560}
      className="md:mt-[60px] md:mb-auto"
    >
      <ModalBody onClose={onClose} existing={existing} onAdd={onAdd} />
    </Modal>
  )
}
