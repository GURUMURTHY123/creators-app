import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { signIn } from '../../../api/auth'
import { SEED_USER } from '../../../api/seed'
import { Button } from '../../../components/ui/Button'
import { PasswordField } from '../../../components/ui/PasswordField'
import { AuthCard, StepHeading } from '../AuthCard'
import { copy, errorMessage } from '../copy'
import { BackRow, EmailChip } from '../EmailChip'
import { useAuthFlow } from '../flow'
import { useSession } from '../session'

/** 3b existing account (1:1550, filled 1:1809, wrong password 1:2606). */
export default function PasswordStep() {
  const navigate = useNavigate()
  const { email } = useAuthFlow()
  const { startSession } = useSession()
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string>()
  const [loading, setLoading] = useState(false)

  if (!email) return <Navigate to="/auth" replace />

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!password || loading) return
    setLoading(true)
    setError(undefined)
    try {
      await signIn(email, password)
      startSession(SEED_USER, 'done')
      void navigate('/bookings')
    } catch (err) {
      setError(errorMessage(err))
      setLoading(false)
    }
  }

  return (
    <AuthCard anchorHeight={458}>
      <form onSubmit={(e) => void onSubmit(e)} noValidate>
        <BackRow to="/auth" />
        <EmailChip email={email} />
        <StepHeading title={copy.password.heading}>{copy.password.subheading}</StepHeading>
        <PasswordField
          wrapperClassName="mt-[25.3px]"
          placeholder={copy.password.placeholder}
          autoComplete="current-password"
          autoFocus
          value={password}
          error={error}
          onChange={(e) => {
            setPassword(e.target.value)
            setError(undefined)
          }}
        />
        <div className={`flex justify-end ${error ? 'mt-[8.7px]' : 'mt-[9.7px]'}`}>
          <Link to="/auth/forgot" className="text-label text-neutral-900">
            {copy.password.forgot}
          </Link>
        </div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="mt-[25.3px] w-full"
          disabled={!password}
          loading={loading}
        >
          {copy.password.submit}
        </Button>
      </form>
    </AuthCard>
  )
}
