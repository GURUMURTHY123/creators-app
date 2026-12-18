import { flushSync } from 'react-dom'
import { useNavigate } from 'react-router'
import { Icon } from '../../components/ui/Icon'
import { copy } from './copy'

/** Back arrow row + grey email chip with "Edit" (1:1550). */
export function BackRow({ to, onBack }: { to: string; onBack?: () => void }) {
  const navigate = useNavigate()
  return (
    <button
      type="button"
      aria-label={copy.chip.back}
      onClick={() => {
        // Commit the step change first so the step guards don't redirect the new location.
        flushSync(() => onBack?.())
        void navigate(to)
      }}
      className="-m-1 flex size-6 cursor-pointer items-center justify-center text-text-secondary"
    >
      <Icon name="arrow-left" size={12} />
    </button>
  )
}

export function EmailChip({ email }: { email: string }) {
  const navigate = useNavigate()
  return (
    <div className="mt-6 flex h-14 items-center justify-between rounded-field bg-surface-chip px-4">
      <span className="min-w-0 truncate text-body text-text-primary">{email}</span>
      <button
        type="button"
        onClick={() => void navigate('/auth')}
        className="ml-4 shrink-0 cursor-pointer text-label text-neutral-900"
      >
        {copy.chip.edit}
      </button>
    </div>
  )
}
