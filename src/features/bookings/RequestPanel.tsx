import type { Request } from '../../api/types'
import { SidePanel } from '../../components/overlay/SidePanel'
import { Button } from '../../components/ui/Button'
import { Icon, type IconName } from '../../components/ui/Icon'
import { formatDay, formatRupees, formatTimeRange, callTypeLabel } from './format'

export interface RequestPanelProps {
  request: Request | null
  onClose: () => void
  onAccept: (request: Request) => void
  onDecline: (request: Request) => void
}

function DetailRow({
  icon,
  label,
  value,
  note,
}: {
  icon: IconName
  label: string
  value: string
  note?: string
}) {
  return (
    <div className="flex gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-surface-sunken text-text-primary">
        <Icon name={icon} />
      </span>
      <div className="min-w-0">
        <div className="text-[12px] leading-4 text-text-secondary">{label}</div>
        <div className="mt-[2px] text-[14px] leading-[18px] font-semibold text-neutral-900">
          {value}
        </div>
        {note && <p className="mt-[3px] text-[12px] leading-4 text-text-muted">{note}</p>}
      </div>
    </div>
  )
}

/** Request details side panel (3:4092). Renders nothing while `request` is null. */
export function RequestPanel({ request: r, onClose, onAccept, onDecline }: RequestPanelProps) {
  const first = r?.fanName.split(' ')[0] ?? ''
  return (
    <SidePanel open={r !== null} onClose={onClose} aria-label="Request details">
      {r && (
        <>
          <div className="flex flex-1 flex-col px-7 pt-7">
            <div className="flex items-start gap-3.5">
              <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-surface-sunken text-[20px] leading-[26px] font-semibold text-text-primary">
                {r.fanInitial}
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-[19px] leading-[25px] font-semibold text-neutral-900">
                  {r.fanName}
                </h2>
                <p className="mt-[3px] text-[13px] leading-[17px] text-text-secondary">
                  {r.handle}
                  {r.sinceLabel ? ` · ${r.sinceLabel}` : ''}
                </p>
                <div className="mt-[5px] flex gap-1.5">
                  <span className="inline-flex h-[22px] items-center rounded-full bg-surface-sunken px-2.5 text-[11px] leading-[14px] font-medium text-text-primary">
                    {r.history}
                  </span>
                  <span className="inline-flex h-[22px] items-center gap-[6px] rounded-full bg-warning-50 px-2.5 text-[11px] leading-[14px] font-medium text-warning-700">
                    <Icon name="clock" />
                    Respond in {r.respondInHours}h
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="-mt-[2px] -mr-[2.5px] flex size-6 max-md:size-11 cursor-pointer items-center justify-center text-[16px] leading-[21px] text-text-secondary"
              >
                ✕
              </button>
            </div>

            <hr className="mt-5 border-border-default" />

            <div className="mt-5 flex flex-col gap-3.5">
              <DetailRow
                icon="video-camera"
                label="Call"
                value={`${callTypeLabel(r.type)} call · ${r.durationMin} min`}
              />
              <DetailRow
                icon="calendar"
                label="When"
                value={`${formatDay(r.startsAt)} · ${formatTimeRange(r.startsAt, r.endsAt)} IST`}
                note={
                  r.otherRequestsForSlot > 0
                    ? `${r.otherRequestsForSlot} other request${r.otherRequestsForSlot > 1 ? 's' : ''} for this time — the first one you accept gets the slot`
                    : undefined
                }
              />
              <DetailRow
                icon="wallet"
                label="Payment"
                value={`${formatRupees(r.price)} paid`}
                note={`Held safely until you accept. Refunded to ${first} automatically if you decline.`}
              />
            </div>

            <div className="mt-[21px] rounded-[12px] bg-surface-sunken px-4 pt-3.5 pb-4">
              <div className="text-[12px] leading-4 font-semibold text-text-secondary">
                Message from {first}
              </div>
              <p className="mt-[7px] text-[14px] leading-[19.5px] text-text-primary">
                “{r.message}”
              </p>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-2.5 border-t-2 border-border-default px-7 pt-[16.5px] pb-[28.5px]">
            <Button variant="danger-outline" onClick={() => onDecline(r)}>
              Decline
            </Button>
            <Button variant="primary" onClick={() => onAccept(r)}>
              Accept
            </Button>
          </div>
        </>
      )}
    </SidePanel>
  )
}
