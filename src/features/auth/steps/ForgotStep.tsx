import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { requestReset } from '../../../api/auth'
import { Button } from '../../../components/ui/Button'
import { AuthCard, StepHeading } from '../AuthCard'
import { copy, errorMessage } from '../copy'
import { BackRow, EmailChip } from '../EmailChip'
import { useAuthFlow } from '../flow'

/** 3b recovery 1 (1:2561). */
export default function ForgotStep() {
  const navigate = useNavigate()
  const { email } = useAuthFlow()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>()

  if (!email) return <Navigate to="/auth" replace />

  async function onSend() {
    setLoading(true)
    setError(undefined)
    try {
      await requestReset(email)
      void navigate('/auth/forgot/sent')
    } catch (err) {
      setError(errorMessage(err))
      setLoading(false)
    }
  }

  return (
    <AuthCard anchorHeight={458}>
      <BackRow to="/auth/password" />
      <EmailChip email={email} />
      <StepHeading title={copy.forgot.heading}>{copy.forgot.subheading}</StepHeading>
      <Button
        variant="primary"
        size="lg"
        className="mt-[25.3px] w-full"
        loading={loading}
        onClick={() => void onSend()}
      >
        {copy.forgot.submit}
      </Button>
      {error && (
        <p role="alert" className="mt-2 font-inter text-caption text-danger">
          {error}
        </p>
      )}
    </AuthCard>
  )
}
