import { useId, useRef, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../ui/cn'
import { useDialogBehaviour, useScrollLock } from './useDialogBehaviour'

export interface ModalProps {
  open: boolean
  onClose: () => void
  title?: ReactNode
  children: ReactNode
  footer?: ReactNode
  /** Desktop width in px (3:4641 uses 560). */
  width?: number
  className?: string
  /** Overrides the title typography (3:7970 uses 20px). */
  titleClassName?: string
  /** Extra classes for the ✕ close button (position overrides). */
  closeClassName?: string
}

/**
 * Centred dialog (3:4641): white, radius 18, 28px inset, shadow 0 8 24 rgba(0,0,0,.2), over a
 * #18171D 45% scrim. Title 19/600 #18171D; ✕ close 15px #5F5F69; footer right-aligned, 10px gap.
 * Below 768px it renders as a bottom sheet.
 */
export function Modal({ open, onClose, title, children, footer, width = 560, className, titleClassName, closeClassName }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  useDialogBehaviour(open, onClose, dialogRef)
  useScrollLock(open)

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center">
      <div aria-hidden className="absolute inset-0 bg-scrim/45" onClick={onClose} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        style={{ '--modal-width': `${width}px` } as CSSProperties}
        className={cn(
          'relative max-h-[calc(100dvh-24px)] w-full overflow-y-auto bg-surface-raised p-7 shadow-modal outline-none',
          'rounded-t-modal md:max-h-[calc(100dvh-48px)] md:w-(--modal-width) md:max-w-[calc(100vw-32px)] md:rounded-modal',
          className,
        )}
      >
        {title && (
          <h2
            id={titleId}
            className={cn(
              'pr-10 font-semibold text-neutral-900',
              titleClassName ?? 'text-[19px] leading-[25px]',
            )}
          >
            {title}
          </h2>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className={cn(
            'absolute top-[38px] right-[23px] flex size-6 max-md:-mt-2.5 max-md:-mr-2.5 max-md:size-11 cursor-pointer items-center justify-center rounded text-[15px] leading-[19px] text-text-secondary focus-visible:outline-2 focus-visible:outline-neutral-900',
            closeClassName,
          )}
        >
          ✕
        </button>
        {children}
        {footer && <div className="mt-[18px] flex justify-end gap-2.5">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}
