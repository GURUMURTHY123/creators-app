import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { sendOtp, signUp } from '../../../api/auth'
import { Button } from '../../../components/ui/Button'
import { PasswordField } from '../../../components/ui/PasswordField'
import { AuthCard, StepHeading } from '../AuthCard'
import { copy, errorMessage } from '../copy'
import { BackRow, EmailChip } from '../EmailChip'
import { useAuthFlow } from '../flow'
import { useSession } from '../session'

/** 3c new account (1:1567, filled 1:1826, weak password 1:2586). */
export default function CreateStep() {
  const navigate = useNavigate()
  const { email, setVerify } = useAuthFlow()
  const { setStep } = useSession()
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string>()
  const [loading, setLoading] = useState(false)

  if (!email) return <Navigate to="/auth" replace />

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!password || error || loading) return
    setLoading(true)
    setError(undefined)
    try {
      await signUp(email, password)
      await sendOtp(email)
      setVerify({ target: email, back: '/auth/create' })
      setStep('verify')
      void navigate('/auth/verify')
    } catch (err) {
      setError(errorMessage(err))
      setLoading(false)
    }
  }

  return (
    <AuthCard anchorHeight={426}>
      <form onSubmit={(e) => void onSubmit(e)} noValidate>
        <BackRow to="/auth" />
        <EmailChip email={email} />
        <StepHeading title={copy.create.heading}>{copy.create.subheading}</StepHeading>
        <PasswordField
          wrapperClassName="mt-[25.3px]"
          placeholder={copy.create.placeholder}
          autoComplete="new-password"
          autoFocus
          value={password}
          error={error}
          helper={copy.create.requirements}
          messageClassName="mt-3 whitespace-nowrap"
          onChange={(e) => {
            setPassword(e.target.value)
            setError(undefined)
          }}
        />
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="mt-[23px] w-full"
          disabled={!password || !!error}
          loading={loading}
        >
          {copy.create.submit}
        </Button>
      </form>
    </AuthCard>
  )
}
