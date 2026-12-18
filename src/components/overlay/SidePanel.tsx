import { useRef, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../ui/cn'
import { useDialogBehaviour, useScrollLock } from './useDialogBehaviour'

export interface SidePanelProps {
  open: boolean
  onClose: () => void
  children: ReactNode
  /** Panel width in px; the request panel in 3:4092 is 500. Full screen below 768px. */
  width?: number
  'aria-label'?: string
  className?: string
}

/**
 * Right-hand panel (3:4092): full height, white, shadow -8 0 32 rgba(0,0,0,.16), over a
 * #18171D 22% scrim. Content (incl. its 28px inset and ✕) is supplied by the caller.
 */
export function SidePanel({
  open,
  onClose,
  children,
  width = 500,
  'aria-label': ariaLabel,
  className,
}: SidePanelProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  useDialogBehaviour(open, onClose, panelRef)
  useScrollLock(open)

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-50">
      <div aria-hidden className="absolute inset-0 bg-scrim/22" onClick={onClose} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        tabIndex={-1}
        style={{ '--panel-width': `${width}px` } as CSSProperties}
        className={cn(
          'absolute inset-y-0 right-0 flex w-full flex-col overflow-y-auto bg-surface-raised shadow-panel outline-none md:w-(--panel-width) md:max-xl:w-[480px]',
          className,
        )}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}
