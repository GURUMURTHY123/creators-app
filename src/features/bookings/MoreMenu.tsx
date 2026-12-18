import { useEffect, useRef, type KeyboardEvent, type RefObject } from 'react'
import { useDialogBehaviour } from '../../components/overlay/useDialogBehaviour'

export interface MoreMenuProps {
  /** The ⋯ button that opened the menu; pressing it again does not count as an outside click. */
  anchor: RefObject<HTMLElement | null>
  open: boolean
  onClose: () => void
  onCancelAll: () => void
}

/**
 * ⋯ menu on an upcoming call (3:4941): one destructive item, 199×48, #E5484D, radius 11.5.
 * The frame draws it under the Upcoming list rather than at the ⋯, so it is positioned inside
 * the (relative) list wrapper: 287px from its left, 46px below it.
 */
export function MoreMenu({ anchor, open, onClose, onCancelAll }: MoreMenuProps) {
  const ref = useRef<HTMLDivElement>(null)
  const first = useRef<HTMLButtonElement>(null)
  useDialogBehaviour(open, onClose, ref, { trap: false, autoFocus: false })

  useEffect(() => {
    if (open) first.current?.focus()
  }, [open])

  useEffect(() => {
    if (!open) return
    const onOutsideClick = (e: MouseEvent) => {
      const target = e.target as Node
      if (ref.current?.contains(target) || anchor.current?.contains(target)) return
      onClose()
    }
    // Close on click, not pointerdown: closing changes the page layout (stats reappear), which
    // would move the target away before the click lands. By click time the target has handled it.
    document.addEventListener('click', onOutsideClick)
    return () => document.removeEventListener('click', onOutsideClick)
  }, [open, onClose, anchor])

  if (!open) return null

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    // Single-item menu: arrows keep focus on the item; Tab closes it like a native menu.
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') e.preventDefault()
    if (e.key === 'Tab') onClose()
  }

  return (
    <div
      ref={ref}
      role="menu"
      aria-label="Call options"
      className="z-20 mb-4 ml-auto xl:absolute xl:top-[calc(100%+46px)] xl:left-[calc(50%-80.5px)] xl:m-0 h-12 w-[199px] rounded-[11.5px] border border-border-default bg-alert"
    >
      <button
        ref={first}
        type="button"
        role="menuitem"
        onClick={onCancelAll}
        onKeyDown={onKeyDown}
        className="block h-full w-full cursor-pointer rounded-[11.5px] pl-[21px] text-left text-[13px] leading-[17px] font-medium text-text-inverse focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
      >
        Cancel all upcoming calls
      </button>
    </div>
  )
}
