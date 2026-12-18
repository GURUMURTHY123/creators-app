import type { ReactNode } from 'react'
import { Icon, type IconName } from '../../../components/ui/Icon'
import { formatDay, formatRupees, formatTime, dayKey } from '../format'

export interface SummaryCardsProps {
  /** Pending fan requests (derived from the list so a decline lowers the count). */
  fanRequests: number
  brandRequests: number
  upcomingThisWeek: number
  /** ISO start of the next call, if any. */
  nextStartsAt?: string
  now: Date
  earned: number
  earnedDeltaPct: number
  earnedComparedTo: string
}

const pad2 = (n: number) => String(n).padStart(2, '0')

function Label({ icon, children }: { icon: IconName; children: ReactNode }) {
  return (
    <div className="flex items-start gap-2.5 text-[13px] leading-[17px] font-medium text-text-secondary">
      <Icon name={icon} className="mt-[3.5px]" />
      <span>{children}</span>
    </div>
  )
}

/** Summary cards of the after-decline frame (3:4414): two small cards over one wide card. */
export function SummaryCards(p: SummaryCardsProps) {
  const month = p.now.toLocaleDateString('en-US', { month: 'short', timeZone: 'Asia/Kolkata' })
  const next = p.nextStartsAt
    ? `Next: ${dayKey(p.nextStartsAt) === dayKey(p.now) ? 'Today' : formatDay(p.nextStartsAt)}, ${formatTime(p.nextStartsAt)}`
    : 'No upcoming calls'
  const small = 'h-[138px] rounded-[14px] border border-border-default p-[11.5px]'
  const num = 'mt-2 text-[24px] leading-[31px] font-semibold text-neutral-900'
  const sub = 'mt-2 text-[12px] leading-4 text-text-muted'
  return (
    <div className="flex flex-col gap-[17px]">
      <div className="grid grid-cols-2 gap-[17px]">
        <div className={small}>
          <div className="ml-0.5 w-[100px]">
            <Label icon="bell">Needs your response</Label>
          </div>
          <div className={num}>{pad2(p.fanRequests + p.brandRequests)}</div>
          <p className={sub}>
            {p.fanRequests} from fans · {p.brandRequests} from brands
          </p>
        </div>
        <div className={small}>
          <div className="ml-0.5 w-[100px]">
            <Label icon="calendar">Upcoming this week</Label>
          </div>
          <div className={num}>{pad2(p.upcomingThisWeek)}</div>
          <p className={sub}>{next}</p>
        </div>
      </div>
      <div className="h-[121px] rounded-[14px] border border-border-default p-5">
        <div className="ml-0.5">
          <Label icon="wallet">Earned from calls · {month}</Label>
        </div>
        <div className={num}>{formatRupees(p.earned)}</div>
        <p className={sub}>
          {p.earnedDeltaPct > 0 ? '+' : p.earnedDeltaPct < 0 ? '-' : ''}
          {Math.abs(p.earnedDeltaPct)}% vs {p.earnedComparedTo}
        </p>
      </div>
    </div>
  )
}
