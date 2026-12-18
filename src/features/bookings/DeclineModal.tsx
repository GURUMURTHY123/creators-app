import { useRef, useState, type KeyboardEvent } from 'react'
import type { Request } from '../../api/types'
import { Modal } from '../../components/overlay/Modal'
import { Button } from '../../components/ui/Button'
import { Checkbox } from '../../components/ui/Checkbox'
import { Chip } from '../../components/ui/Chip'
import { Icon } from '../../components/ui/Icon'
import { callTypeLabel, formatDay, formatRupees, formatTime } from './format'

const REASONS = [
  'I’m not available then',
  'Not something I offer',
  'Fully booked this week',
  'Other',
]
const MAX = 300

export interface DeclineModalProps {
  request: Request | null
  onClose: () => void
  onConfirm: (request: Request, reason: string, note: string, sendBookingLink: boolean) => void
}

function DeclineForm({
  request: r,
  onClose,
  onConfirm,
}: {
  request: Request
  onClose: () => void
  onConfirm: DeclineModalProps['onConfirm']
}) {
  const first = r.fanName.split(' ')[0] ?? r.fanName
  const [reason, setReason] = useState<string>(REASONS[0]!)
  const [note, setNote] = useState('')
  const [sendLink, setSendLink] = useState(true)
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([])
  const pronoun = r.pronoun ?? 'their'

  const moveReason = (e: KeyboardEvent<HTMLElement>, index: number) => {
    const step =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? 1
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? -1
          : 0
    if (!step) return
    e.preventDefault()
    const next = (index + step + REASONS.length) % REASONS.length
    setReason(REASONS[next]!)
    chipRefs.current[next]?.focus()
  }

  return (
    <Modal
      open
      onClose={onClose}
      className="md:mt-1.5"
      title={`Decline ${first}’s request?`}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" onClick={() => onConfirm(r, reason, note.trim(), sendLink)}>
            Decline request
          </Button>
        </>
      }
    >
      <p className="mt-[3px] text-[13px] leading-[17px] text-text-secondary">
        {formatDay(r.startsAt)} · {formatTime(r.startsAt)} · {callTypeLabel(r.type)} ·{' '}
        {r.durationMin} min · {formatRupees(r.price)}
      </p>

      <div className="mt-[18px] text-[13px] leading-[17px] font-semibold text-text-primary">
        Reason
      </div>
      <div
        role="radiogroup"
        aria-label="Reason"
        className="mt-2 flex flex-wrap gap-x-2 gap-y-[8px]"
      >
        {REASONS.map((label, i) => (
          <Chip
            key={label}
            ref={(el) => {
              chipRefs.current[i] = el
            }}
            role="radio"
            aria-checked={reason === label}
            aria-pressed={undefined}
            tabIndex={reason === label ? 0 : -1}
            selected={reason === label}
            onClick={() => setReason(label)}
            onKeyDown={(e) => moveReason(e, i)}
          >
            {label}
          </Chip>
        ))}
      </div>

      <div className="mt-[18px] flex items-baseline gap-[6px] text-[13px] leading-[17px]">
        <label htmlFor="decline-note" className="font-semibold text-text-primary">
          Message for {first}
        </label>
        <span className="text-text-muted">(optional)</span>
      </div>
      <p className="mt-[6px] text-[12px] leading-4 text-text-secondary">
        {first} will see this. A short note on why helps.
      </p>
      <div className="relative mt-[8px]">
        <textarea
          id="decline-note"
          autoFocus
          value={note}
          maxLength={MAX}
          onChange={(e) => setNote(e.target.value)}
          placeholder={`e.g. “So sorry ${first}, I’m travelling that day — would love to chat another time!”`}
          className="block h-[89.5px] w-full resize-none rounded-[9.25px] border-[1.5px] border-border-default bg-surface-raised px-3.5 pt-3 pb-7 text-[14px] leading-[19.5px] text-text-primary outline-none placeholder:text-text-placeholder focus:border-neutral-900"
        />
        <span className="pointer-events-none absolute right-[15px] bottom-[10px] text-[11px] leading-[14px] text-text-muted">
          {note.length} / {MAX}
        </span>
      </div>

      <Checkbox
        className="mt-[18.5px]"
        checked={sendLink}
        onChange={setSendLink}
        label={`Send my booking link so ${first} can pick another time`}
        description="They’ll see your open times for the next 30 days."
      />

      <div className="mt-[18.5px] flex h-[37px] items-center gap-[9px] rounded-[10px] bg-surface-sunken pl-[13.8px] text-[12px] leading-4 text-text-primary">
        <Icon name="wallet" />
        {first} gets {pronoun} {formatRupees(r.price)} back automatically. The slot opens up for
        others.
      </div>
    </Modal>
  )
}

/** Decline confirmation (3:4641). Mounts the form per request so state resets each time. */
export function DeclineModal({ request, onClose, onConfirm }: DeclineModalProps) {
  if (!request) return null
  return <DeclineForm key={request.id} request={request} onClose={onClose} onConfirm={onConfirm} />
}
