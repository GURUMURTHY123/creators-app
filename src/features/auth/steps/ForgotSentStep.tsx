import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { requestReset } from '../../../api/auth'
import { Button } from '../../../components/ui/Button'
import { AuthCard, StepHeading } from '../AuthCard'
import { copy, errorMessage } from '../copy'
import { BackRow, EmailChip } from '../EmailChip'
import { useAuthFlow } from '../flow'

/** 3b recovery 2 (1:2573). */
export default function ForgotSentStep() {
  const navigate = useNavigate()
  const { email } = useAuthFlow()
  const [resending, setResending] = useState(false)
  const [error, setError] = useState<string>()

  if (!email) return <Navigate to="/auth" replace />

  async function onResend() {
    setResending(true)
    setError(undefined)
    try {
      await requestReset(email)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setResending(false)
    }
  }

  return (
    <AuthCard anchorHeight={458}>
      <BackRow to="/auth/forgot" />
      <EmailChip email={email} />
      <StepHeading title={copy.forgotSent.heading}>{copy.forgotSent.subheading(email)}</StepHeading>
      <Button
        variant="primary"
        size="lg"
        className="mt-[25.3px] w-full"
        onClick={() => void navigate('/auth/password')}
      >
        {copy.forgotSent.submit}
      </Button>
      <p className="mt-[23.7px] font-inter text-[13px] leading-4 text-text-tertiary">
        {copy.forgotSent.resendPrompt}
        <button
          type="button"
          disabled={resending}
          onClick={() => void onResend()}
          className="cursor-pointer disabled:cursor-wait"
        >
          {copy.forgotSent.resend}
        </button>
      </p>
      {error && (
        <p role="alert" className="mt-2 font-inter text-caption text-danger">
          {error}
        </p>
      )}
    </AuthCard>
  )
}
