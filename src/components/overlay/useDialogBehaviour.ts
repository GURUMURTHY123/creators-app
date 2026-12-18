import { useEffect, useRef, type RefObject } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function focusables(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE))
}

interface Options {
  /** Trap Tab inside the container (modal / side panel). */
  trap?: boolean
  /** Move focus to the container itself when it opens (no visible ring on a control). */
  autoFocus?: boolean
  /** Delay the initial focus until the container is actually visible (e.g. positioned). */
  ready?: boolean
}

/** Open overlays, oldest first. Only the topmost handles Escape and the Tab trap. */
const overlayStack: symbol[] = []

/**
 * Shared overlay behaviour: Escape closes, focus moves in on open (optionally trapped) and
 * returns to the previously focused element on close.
 */
export function useDialogBehaviour(
  open: boolean,
  onClose: () => void,
  container: RefObject<HTMLElement | null>,
  { trap = true, autoFocus = true, ready = true }: Options = {},
) {
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const token = Symbol('overlay')
    overlayStack.push(token)

    const onKeyDown = (e: KeyboardEvent) => {
      if (overlayStack[overlayStack.length - 1] !== token) return
      if (e.key === 'Escape') {
        e.stopPropagation()
        onCloseRef.current()
        return
      }
      if (!trap || e.key !== 'Tab' || !container.current) return
      const items = focusables(container.current)
      const first = items[0]
      const last = items[items.length - 1]
      if (!first || !last) {
        e.preventDefault()
        return
      }
      const active = document.activeElement
      if (e.shiftKey && (active === first || !container.current.contains(active))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (active === last || !container.current.contains(active))) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      const i = overlayStack.indexOf(token)
      if (i !== -1) overlayStack.splice(i, 1)
      if (previous && document.contains(previous)) previous.focus()
    }
  }, [open, container, trap])

  // Move focus into the container once (and only if focus isn't already inside, so a child's
  // autoFocus wins).
  useEffect(() => {
    if (!open || !autoFocus || !ready) return
    const root = container.current
    if (root && !root.contains(document.activeElement)) root.focus()
  }, [open, autoFocus, ready, container])
}

/** Lock page scroll while an overlay is open. */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
    }
  }, [active])
}
