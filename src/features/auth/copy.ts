/** Every string of the auth flow, verbatim from the frames (part B appends its own sections). */
export const copy = {
  brand: {
    heading: 'Welcome to Creators.app',
    subheading: 'Please sign in or sign up below.',
  },
  email: {
    label: 'Email',
    placeholder: 'you@email.com',
    useMobile: 'Use Mobile Number',
    continue: 'Continue with Email',
    google: 'Sign in with Google',
    apple: 'Sign in with Apple',
  },
  phone: {
    label: 'Mobile number',
    placeholder: '+91 00000 00000',
    useEmail: 'Use Email',
    submit: 'Send Code',
  },
  password: {
    heading: 'Enter your password',
    subheading: 'Welcome back! Enter your password to continue.',
    placeholder: 'Enter your password',
    forgot: 'Forgot password?',
    submit: 'Log In',
  },
  chip: {
    edit: 'Edit',
    back: 'Back',
  },
  forgot: {
    heading: 'Reset your password',
    subheading: "We'll send a reset link to the email above.",
    submit: 'Send Reset Link',
  },
  forgotSent: {
    heading: 'Check your inbox',
    subheading: (email: string) => `We've sent a password reset link to ${email}.`,
    submit: 'Back to Log In',
    resendPrompt: "Didn't get it? ",
    resend: 'Resend link',
  },
  create: {
    heading: 'Create a password',
    subheading: "You're creating a new Creators.app account.",
    placeholder: 'Create a password',
    requirements: 'Use 8+ characters with a mix of letters, numbers & symbols.',
    submit: 'Create Account',
  },
  verify: {
    heading: 'Enter verification code',
    subheading: (target: string) => `We sent a 6-digit code to ${target}.`,
    submit: 'Verify',
    resendPrompt: "Didn't get a code?",
    resendIn: (time: string) => `Resend in ${time}`,
    resend: 'Resend code',
  },
  errors: {
    weak_password: 'Password must be 8+ characters and include a letter, a number, and a symbol.',
    wrong_code: "That code didn't match. Try again.",
    invalid_email: 'Please enter a valid email address.',
    wrong_password: 'Incorrect password. Try again or reset it.',
    generic: 'Something went wrong. Please try again.',
  },
} as const

export function errorMessage(error: unknown): string {
  const code = (error as { code?: unknown } | null)?.code
  if (code === 'invalid_email') return copy.errors.invalid_email
  if (code === 'wrong_password') return copy.errors.wrong_password
  if (code === 'weak_password') return copy.errors.weak_password
  if (code === 'wrong_code') return copy.errors.wrong_code
  return copy.errors.generic
}
