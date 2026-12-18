import { forwardRef, useState } from 'react'
import { Icon } from './Icon'
import { TextField, type TextFieldProps } from './TextField'

export type PasswordFieldProps = Omit<TextFieldProps, 'type' | 'suffix'>

/** TextField with the eye toggle from 1:1809 (18.75×12.5, #353241, 16px from the right edge). */
export const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(function PasswordField(
  props,
  ref,
) {
  const [visible, setVisible] = useState(false)
  return (
    <TextField
      ref={ref}
      {...props}
      type={visible ? 'text' : 'password'}
      suffix={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="-mr-1 flex size-7 shrink-0 cursor-pointer items-center justify-center rounded text-text-primary"
        >
          <Icon name="eye" />
        </button>
      }
    />
  )
})
