import { useEffect, useState } from 'react'
import { Toast } from '../../components/ui/Toast'
import { formatRupees } from './format'

export interface RefundNudgeProps {
  name: string
  amount: number
  onUndo: () => void
  onDismiss: () => void
}

/** Refund toast after a decline (3:4414). Dismisses itself after 8s; hover or focus pauses it. */
export function RefundNudge({ name, amount, onUndo, onDismiss }: RefundNudgeProps) {
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return
    const t = window.setTimeout(onDismiss, 8000)
    return () => window.clearTimeout(t)
  }, [paused, onDismiss])
  return (
    <div
      className="fixed bottom-8 left-1/2 z-[60] -translate-x-1/2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Toast
        tone="success-alt"
        message={`Request declined · ${name.split(' ')[0]} is refunded ${formatRupees(amount)}`}
        action={{ label: 'Undo', onClick: onUndo }}
      />
    </div>
  )
}
