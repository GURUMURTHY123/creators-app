import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { lookupEmail, signIn } from '../../../api/auth'
import { SEED_USER } from '../../../api/seed'
import { Button } from '../../../components/ui/Button'
import { Icon } from '../../../components/ui/Icon'
import { TextField } from '../../../components/ui/TextField'
import { AuthCard, BrandHeader } from '../AuthCard'
import { copy, errorMessage } from '../copy'
import { useAuthFlow } from '../flow'
import { useSession } from '../session'

/** 3a Sign in or sign up (1:1527, filled 1:1770, invalid 1:2686). */
export default function EmailStep() {
  const navigate = useNavigate()
  const { email, setEmail } = useAuthFlow()
  const { startSession } = useSession()
  const [error, setError] = useState<string>()
  const [loading, setLoading] = useState<'email' | 'social' | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email.trim() || loading) return
    setLoading('email')
    setError(undefined)
    try {
      const { exists } = await lookupEmail(email.trim())
      void navigate(exists ? '/auth/password' : '/auth/create')
    } catch (err) {
      setError(errorMessage(err))
      setLoading(null)
    }
  }

  /** Mock OAuth: both providers sign in the seeded demo creator. */
  async function onSocial() {
    if (loading) return
    setLoading('social')
    try {
      await signIn(SEED_USER.email, '')
      startSession(SEED_USER, 'done')
      void navigate('/bookings')
    } catch (err) {
      setError(errorMessage(err))
      setLoading(null)
    }
  }

  return (
    <AuthCard anchorHeight={611}>
      <form onSubmit={(e) => void onSubmit(e)} noValidate>
        <BrandHeader />
        <TextField
          wrapperClassName="mt-[25.5px]"
          label={copy.email.label}
          labelAside={
            <button
              type="button"
              onClick={() => void navigate('/auth/phone')}
              className="flex cursor-pointer items-center gap-[9.5px] text-label text-text-secondary"
            >
              <Icon name="device-mobile" className="text-text-primary" />
              {copy.email.useMobile}
            </button>
          }
          type="email"
          inputMode="email"
          autoComplete="email"
          autoFocus
          placeholder={copy.email.placeholder}
          value={email}
          error={error}
          messageClassName="mt-6"
          onChange={(e) => {
            setEmail(e.target.value)
            setError(undefined)
          }}
        />
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className={`w-full ${error ? 'mt-[23.1px]' : 'mt-6'}`}
          disabled={!email.trim()}
          loading={loading === 'email'}
        >
          {copy.email.continue}
        </Button>
      </form>
      <hr className="-mx-12 mt-8 border-0 border-t border-border-subtle max-sm:-mx-6" />
      <div className="mt-8 flex flex-col gap-3">
        <Button
          variant="social"
          icon="google"
          disabled={loading !== null}
          onClick={() => void onSocial()}
        >
          {copy.email.google}
        </Button>
        <Button
          variant="social"
          icon="apple"
          disabled={loading !== null}
          onClick={() => void onSocial()}
        >
          {copy.email.apple}
        </Button>
      </div>
    </AuthCard>
  )
}
