import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { sendOtp } from '../../../api/auth'
import { Button } from '../../../components/ui/Button'
import { Icon } from '../../../components/ui/Icon'
import { TextField } from '../../../components/ui/TextField'
import { AuthCard, BrandHeader } from '../AuthCard'
import { copy, errorMessage } from '../copy'
import { useAuthFlow } from '../flow'
import { useSession } from '../session'

/** 3a via phone (1:1647, filled 1:1793). */
export default function PhoneStep() {
  const navigate = useNavigate()
  const { phone, setPhone, setVerify } = useAuthFlow()
  const { setStep } = useSession()
  const [error, setError] = useState<string>()
  const [loading, setLoading] = useState(false)
  const valid = phone.replace(/\D/g, '').length >= 7

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!valid || loading) return
    setLoading(true)
    setError(undefined)
    try {
      await sendOtp(phone)
      setVerify({ target: phone, back: '/auth/phone' })
      setStep('verify')
      void navigate('/auth/verify')
    } catch (err) {
      setError(errorMessage(err))
      setLoading(false)
    }
  }

  return (
    <AuthCard className="pb-[34px]">
      <form onSubmit={(e) => void onSubmit(e)} noValidate>
        <BrandHeader />
        <TextField
          wrapperClassName="mt-[25.5px]"
          label={copy.phone.label}
          labelAside={
            <button
              type="button"
              onClick={() => void navigate('/auth')}
              className="flex cursor-pointer items-center gap-[7.5px] text-label text-text-secondary"
            >
              <Icon name="envelope" className="text-text-primary" />
              {copy.phone.useEmail}
            </button>
          }
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          autoFocus
          placeholder={copy.phone.placeholder}
          value={phone}
          error={error}
          onChange={(e) => {
            setPhone(e.target.value)
            setError(undefined)
          }}
        />
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="mt-6 w-full"
          disabled={!valid}
          loading={loading}
        >
          {copy.phone.submit}
        </Button>
      </form>
    </AuthCard>
  )
}
