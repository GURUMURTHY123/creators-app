import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from './cn'
import { FieldMessage } from './FieldMessage'

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  label?: ReactNode
  /** Right-aligned content on the label row, e.g. "Use Mobile Number" (1:1527). */
  labelAside?: ReactNode
  error?: string
  helper?: string
  /** Content inside the box before the input (e.g. a country code). */
  prefix?: ReactNode
  /** Content inside the box after the input (e.g. the password eye). */
  suffix?: ReactNode
  /** Class for the outer wrapper. */
  wrapperClassName?: string
  /** Overrides the 8px gap above the message (1:2606); the email step (1:2686) uses mt-6. */
  messageClassName?: string
}

/**
 * Auth text field (1:1527): 56px tall box, 1px #E2E0E6 stroke, radius 8, text 16px from the outer edge,
 * Geist 16 text; placeholder #6C6C77. Error (1:2686): 1.5px #DB332E stroke + message.
 * Label row is 16/600 and sits 24px above the box.
 */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  {
    label,
    labelAside,
    error,
    helper,
    prefix,
    suffix,
    wrapperClassName,
    messageClassName,
    className,
    id,
    ...rest
  },
  ref,
) {
  const autoId = useId()
  const inputId = id ?? autoId
  const messageId = `${inputId}-message`
  const message = error ?? helper

  return (
    <div className={cn('flex w-full flex-col', wrapperClassName)}>
      {(label || labelAside) && (
        <div className="mb-6 flex items-center justify-between">
          {label && (
            <label htmlFor={inputId} className="text-label text-text-primary">
              {label}
            </label>
          )}
          {labelAside}
        </div>
      )}
      <div
        className={cn(
          // 1.5px strokes are drawn as 1px border + 0.5px inset ring (Chromium snaps fractional borders).
          'flex h-14 w-full items-center gap-2 rounded-field border bg-surface-raised px-[15px]',
          error
            ? 'border-danger shadow-[inset_0_0_0_0.5px_var(--color-danger)] [&_input]:text-text-strong'
            : 'border-border-default focus-within:border-neutral-900 focus-within:shadow-[inset_0_0_0_0.5px_var(--color-neutral-900)]',
        )}
      >
        {prefix}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={cn(
            'h-full min-w-0 flex-1 bg-transparent text-body text-text-primary outline-none placeholder:text-text-tertiary',
            className,
          )}
          {...rest}
        />
        {suffix}
      </div>
      {message && (
        <FieldMessage id={messageId} tone={error ? 'error' : 'helper'} className={messageClassName}>
          {message}
        </FieldMessage>
      )}
    </div>
  )
})
