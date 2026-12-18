import { useId, useRef, type ClipboardEvent, type KeyboardEvent } from 'react'
import { cn } from './cn'
import { FieldMessage } from './FieldMessage'

export interface OtpInputProps {
  length?: number
  value: string
  onChange: (value: string) => void
  error?: string
  disabled?: boolean
  autoFocus?: boolean
  /** Accessible name for the group. */
  label?: string
}

/**
 * One-time-code boxes (1:1628 empty, 1:1863 filled, 1:2626 error): 56×56 boxes, 1px #E2E0E6
 * stroke, radius 8, spread across the row; digits Inter 20/500 #17171C. Error: 1.5px #DB332E
 * stroke and red digits, message 24px below (1:2626).
 */
export function OtpInput({
  length = 6,
  value,
  onChange,
  error,
  disabled,
  autoFocus,
  label = 'Verification code',
}: OtpInputProps) {
  const refs = useRef<Array<HTMLInputElement | null>>([])
  const messageId = useId()
  const digits = Array.from({ length }, (_, i) => value[i] ?? '')

  const focus = (i: number) => {
    const el = refs.current[Math.max(0, Math.min(length - 1, i))]
    el?.focus()
    el?.select()
  }

  const setAt = (i: number, digit: string) => {
    const next = digits.slice()
    next[i] = digit
    onChange(next.join('').slice(0, length))
  }

  const fill = (from: number, text: string) => {
    const incoming = text.replace(/\D/g, '')
    if (!incoming) return
    const next = digits.slice()
    let i = from
    for (const ch of incoming) {
      if (i >= length) break
      next[i++] = ch
    }
    onChange(next.join(''))
    focus(Math.min(i, length - 1))
  }

  const handleKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault()
      if (digits[i]) setAt(i, '')
      else if (i > 0) {
        setAt(i - 1, '')
        focus(i - 1)
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      focus(i - 1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      focus(i + 1)
    }
  }

  const handlePaste = (i: number, e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    fill(i, e.clipboardData.getData('text'))
  }

  return (
    <div className="w-full">
      <div role="group" aria-label={label} className="flex w-full justify-between">
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            value={digit}
            disabled={disabled}
            autoFocus={autoFocus && i === 0}
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            aria-label={`Digit ${i + 1}`}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? messageId : undefined}
            onChange={(e) => {
              let typed = e.target.value.replace(/\D/g, '')
              // Typing over an existing digit yields two characters; keep the new one.
              if (typed.length === 2 && digit) typed = typed.replace(digit, '') || digit
              if (typed.length > 1) fill(i, typed)
              else if (typed) {
                setAt(i, typed)
                focus(i + 1)
              }
            }}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={(e) => handlePaste(i, e)}
            onFocus={(e) => e.target.select()}
            className={cn(
              'size-14 rounded-field bg-surface-raised text-center font-inter text-[20px] leading-6 font-medium outline-none',
              error
                ? 'border border-danger text-danger shadow-[inset_0_0_0_0.5px_var(--color-danger)]'
                : 'border border-border-default text-text-strong focus:border-neutral-900 focus:shadow-[inset_0_0_0_0.5px_var(--color-neutral-900)]',
            )}
          />
        ))}
      </div>
      {error && (
        <FieldMessage id={messageId} tone="error" className="mt-6">
          {error}
        </FieldMessage>
      )}
    </div>
  )
}
