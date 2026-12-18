import { ApiError, delay, load, save } from './client'
import { DEMO } from './demo'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim())
}

/** 8+ characters including a letter, a number and a symbol (copy of frame 1:2586). */
export function isStrongPassword(password: string): boolean {
  return (
    password.length >= 8 &&
    /[A-Za-z]/.test(password) &&
    /\d/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  )
}

function registered(): string[] {
  const list = load<unknown>('registered', [])
  return Array.isArray(list) ? list.filter((e): e is string => typeof e === 'string') : []
}

function normalize(email: string): string {
  return email.trim().toLowerCase()
}

export async function lookupEmail(email: string): Promise<{ exists: boolean }> {
  await delay()
  if (!isValidEmail(email))
    throw new ApiError('invalid_email', 'Please enter a valid email address.')
  const e = normalize(email)
  return { exists: e.endsWith(DEMO.existingDomain) || registered().includes(e) }
}

/** Existing accounts accept any password except `wrongpass`. */
export async function signIn(_email: string, password: string): Promise<void> {
  await delay()
  if (password === DEMO.wrongPassword) {
    throw new ApiError('wrong_password', 'Incorrect password. Try again or reset it.')
  }
}

export async function signUp(email: string, password: string): Promise<void> {
  await delay()
  if (!isStrongPassword(password)) {
    throw new ApiError(
      'weak_password',
      'Password must be 8+ characters and include a letter, a number, and a symbol.',
    )
  }
  const e = normalize(email)
  const list = registered()
  if (!list.includes(e)) save('registered', [...list, e])
}

export async function sendOtp(_target: string): Promise<void> {
  await delay()
}

export async function verifyOtp(code: string): Promise<void> {
  await delay()
  if (code === DEMO.wrongCode)
    throw new ApiError('wrong_code', "That code didn't match. Try again.")
}

export async function requestReset(_email: string): Promise<void> {
  await delay()
}
