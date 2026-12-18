export const STORAGE_PREFIX = 'creators:'

export class ApiError extends Error {
  code: string
  constructor(code: string, message: string) {
    super(message)
    this.name = 'ApiError'
    this.code = code
  }
}

/** Simulated network latency: 300–800 ms, none in tests. */
export function delay(ms?: number): Promise<void> {
  const wait = import.meta.env.MODE === 'test' ? 0 : (ms ?? 300 + Math.random() * 500)
  return new Promise((resolve) => setTimeout(resolve, wait))
}

/** Reads a stored value; falls back when missing, unparsable, null or rejected by `isValid`. */
export function load<T>(key: string, fallback: T, isValid?: (value: unknown) => value is T): T {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key)
    if (raw === null) return fallback
    const value: unknown = JSON.parse(raw)
    if (value === null || value === undefined) return fallback
    if (isValid ? !isValid(value) : typeof value !== typeof fallback) return fallback
    return value as T
  } catch {
    return fallback
  }
}

export function save<T>(key: string, value: T): void {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value))
  } catch {
    // Storage full or unavailable (private mode): keep working in memory.
  }
}

export function remove(key: string): void {
  localStorage.removeItem(STORAGE_PREFIX + key)
}

/** Clears every localStorage key the app owns (API data and session). */
export function resetDemo(): void {
  const owned: string[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key?.startsWith(STORAGE_PREFIX)) owned.push(key)
  }
  owned.forEach((key) => localStorage.removeItem(key))
}
