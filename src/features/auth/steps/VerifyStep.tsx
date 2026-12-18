import { useEffect, useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { sendOtp, verifyOtp } from '../../../api/auth'
import { Button } from '../../../components/ui/Button'
import { OtpInput } from '../../../components/ui/OtpInput'
import { AuthCard, StepHeading } from '../AuthCard'
import { copy, errorMessage } from '../copy'
import { BackRow } from '../EmailChip'
import { useAuthFlow } from '../flow'
import { useSession } from '../session'

const RESEND_SECONDS = 30

function clock(seconds: number): string {
  return `00:${String(seconds).padStart(2, '0')}`
}

/** 3e code verification (1:1628, filled 1:1863, incorrect 1:2626). */
export default function VerifyStep() {
  const navigate = useNavigate()
  const { verify, setVerify, setEmail, setPhone } = useAuthFlow()
  const { startSession, setStep } = useSession()
  const [code, setCode] = useState('')
  const [error, setError] = useState<string>()
  const [loading, setLoading] = useState(false)
  const [left, setLeft] = useState(RESEND_SECONDS)

  useEffect(() => {
    if (left <= 0) return
    const id = window.setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => window.clearTimeout(id)
  }, [left])

  const noTarget = !verify
  useEffect(() => {
    if (noTarget) setStep('anon')
  }, [noTarget, setStep])
  if (!verify) return <Navigate to="/auth" replace />
  const { target, back } = verify
  const isEmail = back === '/auth/create'

  function goBack() {
    // After a reload the in-memory fields are gone; restore what the previous step needs.
    if (isEmail) setEmail(target)
    else setPhone(target)
    setVerify(null)
    setStep('anon')
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (code.length < 6 || loading) return
    setLoading(true)
    setError(undefined)
    try {
      await verifyOtp(code)
      setVerify(null)
      startSession({ email: isEmail ? target : '', name: '', initials: '', website: '' }, 'profile')
      void navigate('/onboarding/profile')
    } catch (err) {
      setError(errorMessage(err))
      setLoading(false)
    }
  }

  async function onResend() {
    setLeft(RESEND_SECONDS)
    setCode('')
    setError(undefined)
    try {
      await sendOtp(target)
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <AuthCard anchorHeight={386}>
      <form onSubmit={(e) => void onSubmit(e)} noValidate>
        <BackRow to={back} onBack={goBack} />
        <StepHeading title={copy.verify.heading}>
          {copy.verify.subheading(target)}
        </StepHeading>
        <div className="mt-[25.3px]">
          <OtpInput
            autoFocus
            value={code}
            error={error}
            onChange={(v) => {
              setCode(v)
              setError(undefined)
            }}
          />
        </div>
        <p className="mt-6 flex justify-center gap-[3.3px] text-caption text-text-secondary">
          {copy.verify.resendPrompt}
          {left > 0 ? (
            <span className="text-text-primary">{copy.verify.resendIn(clock(left))}</span>
          ) : (
            <button
              type="button"
              onClick={() => void onResend()}
              className="cursor-pointer text-text-primary"
            >
              {copy.verify.resend}
            </button>
          )}
        </p>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="mt-6 w-full"
          disabled={code.length < 6}
          loading={loading}
        >
          {copy.verify.submit}
        </Button>
      </form>
    </AuthCard>
  )
}
