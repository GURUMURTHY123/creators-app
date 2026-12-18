export const MAX_PHOTO_BYTES = 5 * 1024 * 1024
export const ACCEPTED_TYPES = ['image/png', 'image/jpeg'] as const

export type ImageProblem = 'type' | 'size'
export type ImageCheck = { ok: true } | { ok: false; reason: ImageProblem }

function isAccepted(file: File): boolean {
  if (ACCEPTED_TYPES.some((t) => t === file.type)) return true
  return !file.type && /\.(png|jpe?g)$/i.test(file.name)
}

/** PNG or JPG up to 5MB (copy of frame 1:1680). */
export function validateImage(file: File): ImageCheck {
  if (!isAccepted(file)) return { ok: false, reason: 'type' }
  if (file.size > MAX_PHOTO_BYTES) return { ok: false, reason: 'size' }
  return { ok: true }
}

/** Demo hook: files whose name starts with `fail` simulate a failed upload (documented in the README). */
export function simulatesFailure(file: File): boolean {
  return file.name.toLowerCase().startsWith('fail')
}

/** Alternatives offered when the username is taken (1:2654): aanya.kapoor, aanya_k, itsaanya. */
export function usernameSuggestions(username: string, lastName: string): string[] {
  const base = username.trim().toLowerCase()
  const last = lastName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
  const list = [last && `${base}.${last}`, last && `${base}_${last[0]}`, `its${base}`]
  return list.filter((s): s is string => !!s)
}
