import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

interface FlowValue {
  /** Email typed on the first step; reused by password, recovery and create-account. */
  email: string
  setEmail: (email: string) => void
  /** Phone number typed on the phone step; reused by the verify step. */
  phone: string
  setPhone: (phone: string) => void
  /** Where the verification code went and where Back returns to; set by the step that sent it. */
  verify: { target: string; back: string } | null
  setVerify: (verify: { target: string; back: string } | null) => void
}

const VERIFY_KEY = 'creators.verify'
type Verify = NonNullable<FlowValue['verify']>

/** Verify target survives a reload (the session step 'verify' does too); kept per tab. */
function readVerify(): Verify | null {
  try {
    const v: unknown = JSON.parse(sessionStorage.getItem(VERIFY_KEY) ?? 'null')
    if (typeof v === 'object' && v !== null) {
      const { target, back } = v as Record<string, unknown>
      if (typeof target === 'string' && typeof back === 'string') return { target, back }
    }
  } catch {
    /* unavailable or corrupt: treat as no target */
  }
  return null
}

function writeVerify(v: Verify | null) {
  try {
    if (v) sessionStorage.setItem(VERIFY_KEY, JSON.stringify(v))
    else sessionStorage.removeItem(VERIFY_KEY)
  } catch {
    /* storage unavailable */
  }
}

const FlowContext = createContext<FlowValue | null>(null)

export function AuthFlowProvider({ children }: { children: ReactNode }) {
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [verify, setVerifyState] = useState<FlowValue['verify']>(readVerify)
  const setVerify = useCallback((v: FlowValue['verify']) => {
    writeVerify(v)
    setVerifyState(v)
  }, [])
  const value = useMemo(
    () => ({ email, setEmail, phone, setPhone, verify, setVerify }),
    [email, phone, verify, setVerify],
  )
  return <FlowContext.Provider value={value}>{children}</FlowContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuthFlow(): FlowValue {
  const ctx = useContext(FlowContext)
  if (!ctx) throw new Error('useAuthFlow must be used within AuthFlowProvider')
  return ctx
}
