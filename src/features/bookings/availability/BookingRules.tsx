import type { Availability, BookingRules as Rules } from '../../../api/types'
import { Select } from '../../../components/ui/Select'
import { RECOMMENDED_RULES } from './slots'

const BREAKS = [0, 5, 10, 15, 30]
const NOTICES = [1, 2, 4, 12, 24, 48]
const AHEAD = [7, 14, 30, 60, 90]

const withCurrent = (list: number[], current: number) =>
  list.includes(current) ? list : [...list, current].sort((a, b) => a - b)

function Rule({
  label,
  value,
  options,
  format,
  onChange,
}: {
  label: string
  value: number
  options: number[]
  format: (n: number) => string
  onChange: (n: number) => void
}) {
  return (
    <div className="flex h-[31px] items-center justify-between gap-3">
      <span className="text-[13px] leading-[17px] font-medium text-text-primary">{label}</span>
      <Select
        variant="filled"
        aria-label={label}
        value={String(value)}
        onChange={(e) => onChange(Number(e.target.value))}
        options={withCurrent(options, value).map((n) => ({ value: String(n), label: format(n) }))}
      />
    </div>
  )
}

export interface BookingRulesProps {
  rules: Rules
  onChange: (rules: Rules) => void
}

/** "Booking rules" card (3:6514). */
export function BookingRules({ rules, onChange }: BookingRulesProps) {
  return (
    <section className="rounded-[14px] border border-border-muted p-5">
      <h2 className="text-[15px] leading-[19px] font-semibold text-neutral-900">Booking rules</h2>
      <p className="mt-[15px] text-[12px] leading-4 text-text-secondary">
        Recommended settings — most creators keep these.
      </p>
      <div className="mt-[13.5px] flex flex-col gap-3.5">
        <Rule
          label="Break between calls"
          value={rules.breakMinutes}
          options={BREAKS}
          format={(n) => `${n} min`}
          onChange={(breakMinutes) => onChange({ ...rules, breakMinutes })}
        />
        <Rule
          label="Notice before a booking"
          value={rules.noticeHours}
          options={NOTICES}
          format={(n) => `${n} ${n === 1 ? 'hour' : 'hours'}`}
          onChange={(noticeHours) => onChange({ ...rules, noticeHours })}
        />
        <Rule
          label="Book up to"
          value={rules.bookAheadDays}
          options={AHEAD}
          format={(n) => `${n} days ahead`}
          onChange={(bookAheadDays) => onChange({ ...rules, bookAheadDays })}
        />
      </div>
      <button
        type="button"
        onClick={() => onChange({ ...RECOMMENDED_RULES })}
        className="mt-3.5 block max-md:min-h-11 cursor-pointer text-[12px] leading-4 font-semibold text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        Reset to recommended
      </button>
    </section>
  )
}

/** "Barter collaborations" card (3:6514). */
export function BarterCard({ barter }: { barter: Availability['barter'] }) {
  const limit = barter.followerLimit.toLocaleString('en-US')
  return (
    <section className="rounded-[14px] border border-border-muted p-5">
      <h2 className="text-[15px] leading-[19px] font-semibold text-neutral-900">
        Barter collaborations
      </h2>
      <p className="mt-[15px] max-w-[318px] text-[12px] leading-4 text-text-secondary">
        Whether brands can offer you a product-exchange deal instead of a paid one — based on your
        Instagram follower count.
      </p>
      <p className="mt-2.5 flex items-start gap-2 text-[13px] leading-[17px] font-semibold text-neutral-900">
        <span aria-hidden className="mt-[5px] size-2 shrink-0 rounded-full bg-neutral-900" />
        {barter.available
          ? `Available to you — under ${limit} Instagram followers`
          : `Not available to you — ${limit}+ Instagram followers`}
      </p>
      <p className="mt-2.5 max-w-[318px] text-[12px] leading-4 text-text-secondary">
        AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
      </p>
    </section>
  )
}
