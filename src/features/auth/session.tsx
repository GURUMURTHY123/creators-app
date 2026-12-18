import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { load, remove, save } from '../../api/client'
import type { User } from '../../api/types'
import { STEP_PATHS, type Step } from './steps-map'

interface SessionState {
  user: User | null
  step: Step
}

interface SessionValue extends SessionState {
  setStep: (step: Step) => void
  /** Set the user (and optionally the step) in one go, e.g. after sign in. */
  startSession: (user: User, step: Step) => void
  updateUser: (patch: Partial<User>) => void
  signOut: () => void
}

const KEY = 'session'
const ANON: SessionState = { user: null, step: 'anon' }

function isSessionState(v: unknown): v is SessionState {
  if (typeof v !== 'object' || v === null) return false
  const { step, user } = v as Record<string, unknown>
  return (
    typeof step === 'string' && Object.hasOwn(STEP_PATHS, step) && (user === null || typeof user === 'object')
  )
}

const SessionContext = createContext<SessionValue | null>(null)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SessionState>(() =>
    load<SessionState>(KEY, ANON, isSessionState),
  )

  const commit = useCallback((update: (prev: SessionState) => SessionState) => {
    setState((prev) => {
      const next = update(prev)
      save(KEY, next)
      return next
    })
  }, [])

  const value = useMemo<SessionValue>(
    () => ({
      ...state,
      setStep: (step) => commit((prev) => ({ ...prev, step })),
      startSession: (user, step) => commit(() => ({ user, step })),
      updateUser: (patch) =>
        commit((prev) => ({ ...prev, user: prev.user ? { ...prev.user, ...patch } : null })),
      signOut: () => {
        remove(KEY)
        setState(ANON)
      },
    }),
    [state, commit],
  )

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSession(): SessionValue {
  const ctx = useContext(SessionContext)
  if (!ctx) throw new Error('useSession must be used within SessionProvider')
  return ctx
}
