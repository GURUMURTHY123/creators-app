import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../ui/cn'
import { useDialogBehaviour } from './useDialogBehaviour'

export type PopoverPlacement = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'

export interface PopoverProps {
  anchor: RefObject<HTMLElement | null>
  open: boolean
  onClose: () => void
  placement: PopoverPlacement
  children: ReactNode
  /** Distance from the anchor in px. */
  offset?: number
  className?: string
  /** ARIA role of the surface; use "menu" for action lists. */
  role?: 'dialog' | 'menu' | 'listbox'
  'aria-label'?: string
}

const VIEWPORT_MARGIN = 8

/**
 * Anchored popover (3:5893): white, 1px #E6E3DE stroke, radius 12, shadow 0 8 24
 * rgba(0,0,0,.16). Closes on Escape and outside click; returns focus to the anchor.
 */
export function Popover({
  anchor,
  open,
  onClose,
  placement,
  children,
  offset = 8,
  className,
  role = 'dialog',
  'aria-label': ariaLabel,
}: PopoverProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null)
  useDialogBehaviour(open, onClose, ref, { trap: false, ready: pos !== null })

  useLayoutEffect(() => {
    if (!open) return
    const update = () => {
      const a = anchor.current?.getBoundingClientRect()
      const el = ref.current
      if (!a || !el) return
      const w = el.offsetWidth
      const h = el.offsetHeight
      const [side, align] = placement.split('-') as ['top' | 'bottom', 'start' | 'end']
      let top = side === 'bottom' ? a.bottom + offset : a.top - offset - h
      let left = align === 'start' ? a.left : a.right - w
      left = Math.min(Math.max(VIEWPORT_MARGIN, left), window.innerWidth - w - VIEWPORT_MARGIN)
      top = Math.min(Math.max(VIEWPORT_MARGIN, top), window.innerHeight - h - VIEWPORT_MARGIN)
      setPos({ top, left })
    }
    update()
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, true)
    return () => {
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update, true)
    }
  }, [open, anchor, placement, offset])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node
      if (ref.current?.contains(target) || anchor.current?.contains(target)) return
      onClose()
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open, onClose, anchor])

  if (!open) return null

  return createPortal(
    <div
      ref={ref}
      role={role}
      aria-label={ariaLabel}
      tabIndex={-1}
      style={{ top: pos?.top ?? 0, left: pos?.left ?? 0, visibility: pos ? 'visible' : 'hidden' }}
      className={cn(
        'fixed z-50 rounded-segment border border-border-muted bg-surface-raised shadow-popover outline-none',
        className,
      )}
    >
      {children}
    </div>,
    document.body,
  )
}
