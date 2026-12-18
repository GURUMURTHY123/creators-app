import { Button } from '../../../components/ui/Button'
import { Modal } from '../../../components/overlay/Modal'

export interface UnsavedChangesModalProps {
  open: boolean
  /** C41 = leaving the page; C42 = switching to the Pricing tab. */
  variant: 'leave' | 'pricing'
  saving: boolean
  onDiscard: () => void
  onSave: () => void
  onStay: () => void
}

const COPY = {
  leave: {
    body: 'You changed your weekly hours. If you leave now, these changes won’t be saved.',
    save: 'Save and leave',
    stay: 'Keep editing',
  },
  pricing: {
    body: 'You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost.',
    save: 'Save availability',
    stay: 'Stay on Availability',
  },
} as const

/** Unsaved-changes dialog (3:7424 leave, 3:7660 tab switch): 440 wide, 24px inset, no ✕. */
export function UnsavedChangesModal({
  open,
  variant,
  saving,
  onDiscard,
  onSave,
  onStay,
}: UnsavedChangesModalProps) {
  const copy = COPY[variant]
  return (
    <Modal
      open={open}
      onClose={onStay}
      title="Save changes to availability?"
      width={440}
      className="p-6!"
      titleClassName="text-[18px] leading-[23px]"
      closeClassName="hidden"
    >
      <p className="mt-[15px] text-[14px] leading-[19.5px] text-text-secondary">{copy.body}</p>
      <div className="mt-4 flex gap-2.5">
        <Button variant="secondary" className="flex-1" disabled={saving} onClick={onDiscard}>
          Discard
        </Button>
        <Button variant="primary" className="flex-1" loading={saving} onClick={onSave}>
          {copy.save}
        </Button>
      </div>
      <button
        type="button"
        onClick={onStay}
        disabled={saving}
        className="mx-auto mt-3.5 block cursor-pointer text-[13px] leading-[17px] font-semibold text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        {copy.stay}
      </button>
    </Modal>
  )
}
