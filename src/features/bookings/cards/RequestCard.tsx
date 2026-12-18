import type { Request } from '../../../api/types'
import { Button } from '../../../components/ui/Button'
import { Icon } from '../../../components/ui/Icon'
import { callTypeLabel, formatDay, formatRupees, formatTimeRange } from '../format'
import { Avatar } from '../../../components/ui/Avatar'
import { PhotoAvatar } from './PhotoAvatar'

export interface RequestCardProps {
  request: Request
  onAccept: (request: Request) => void
  onDecline: (request: Request) => void
  onViewDetails: (request: Request) => void
  accepting?: boolean
  avatar?: 'photo' | 'letter'
  /** Show the fan's message as a quote under the date (3:4414). */
  showQuote?: boolean
  acceptIcon?: boolean
  showSlotConflict?: boolean
  /** The request whose details panel is open: 2px dark outline. */
  selected?: boolean
}

/** Cards preview the first sentence of the fan's message; the panel shows all of it. */
function firstSentence(text: string): string {
  return text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text
}

export function RequestCard({
  request: r,
  onAccept,
  onDecline,
  onViewDetails,
  accepting,
  avatar = 'photo',
  showQuote = false,
  acceptIcon = false,
  showSlotConflict = true,
  selected = false,
}: RequestCardProps) {
  const typeIcon = r.type === 'video' ? 'video-camera' : 'phone'
  return (
    <article
      className={
        selected
          ? 'rounded-[14px] border-2 border-neutral-900 p-[19px]'
          : 'rounded-[14px] border border-border-default p-5'
      }
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 gap-2">
          {avatar === 'letter' ? (
            <Avatar initials={r.fanInitial} size={24} alt={r.fanName} />
          ) : (
            <PhotoAvatar name={r.fanName} initial={r.fanInitial} />
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2 max-xl:flex-wrap">
              <span className="text-[15px] leading-[22px] font-semibold text-neutral-900">
                {r.fanName}
              </span>
              <span className="inline-flex h-[22px] items-center gap-[7px] rounded-full bg-surface-raised px-[10.8px] text-[11px] leading-[14px] font-medium text-text-primary">
                <Icon name={typeIcon} />
                {callTypeLabel(r.type)} · {r.durationMin} min
              </span>
            </div>
            <p className="mt-[3.1px] text-[13px] leading-[17px] text-text-secondary">
              {r.handle} · {r.history}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-[6.7px]">
          <span className="text-[15px] leading-[19px] font-semibold text-neutral-900">
            {formatRupees(r.price)}
          </span>
          <span className="inline-flex h-[22px] w-[118px] items-center justify-center gap-[7px] rounded-full bg-warning-50 text-[11px] leading-[14px] font-medium text-warning-700">
            <Icon name="clock" />
            Respond in {r.respondInHours}h
          </span>
        </div>
      </div>

      <div className="mt-[14px] pl-[1.8px]">
        <div className="flex items-center gap-[7.8px] text-[13px] leading-[17px] font-medium text-text-primary">
          <Icon name="calendar" className="text-text-secondary" />
          {formatDay(r.startsAt)} · {formatTimeRange(r.startsAt, r.endsAt)}
        </div>
        {showSlotConflict && r.otherRequestsForSlot > 0 && (
          <div className="mt-2 -ml-[1.8px] inline-flex h-[22px] items-center max-xl:h-auto max-xl:min-h-[22px] max-xl:py-1 gap-[7px] rounded-[6px] bg-surface-sunken px-[9px] text-[11px] leading-[14px] font-medium text-text-primary">
            <Icon name="clock" />
            {r.otherRequestsForSlot} other request{r.otherRequestsForSlot > 1 ? 's' : ''} for this
            time · the first one you accept gets the slot
          </div>
        )}
        {showQuote && r.message && (
          <p className="mt-[9px] -ml-[1.8px] text-[13px] leading-[17px] text-text-secondary">
            &quot;{firstSentence(r.message)}&quot;
          </p>
        )}
      </div>

      <div
        className={showQuote ? 'mt-[15.4px] flex items-center' : 'mt-[13.5px] flex items-center'}
      >
        <button
          type="button"
          onClick={() => onViewDetails(r)}
          className="inline-flex cursor-pointer items-center gap-[8.5px] max-md:min-h-11 text-[13px] leading-[17px] font-medium text-text-primary"
        >
          View details
          <Icon name="caret-right" size={8.25} />
        </button>
        <div className="ml-auto flex items-center gap-[10.5px]">
          <Button variant="secondary" size="sm" onClick={() => onDecline(r)}>
            Decline
          </Button>
          <Button
            variant="primary"
            size="sm"
            icon={acceptIcon ? 'check' : undefined}
            className={
              acceptIcon ? 'w-[95px]! justify-start! gap-[10.1px]! pr-0! pl-[15.8px]!' : undefined
            }
            disabled={accepting}
            onClick={() => onAccept(r)}
          >
            Accept
          </Button>
        </div>
      </div>
    </article>
  )
}
