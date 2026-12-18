import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { checkUsername, saveProfile } from '../../api/profile'
import { Button } from '../../components/ui/Button'
import { cn } from '../../components/ui/cn'
import { FieldMessage } from '../../components/ui/FieldMessage'
import { Icon } from '../../components/ui/Icon'
import { errorMessage } from '../auth/copy'
import { useSession } from '../auth/session'
import { profileCopy as t } from './copy'
import { CropModal, FailedModal } from './CropModal'
import { PhotoUploader } from './PhotoUploader'
import { simulatesFailure, usernameSuggestions, validateImage } from './upload'

type PhotoProblem = 'size' | 'type' | 'required'
type Dialog = { kind: 'crop'; src: string } | { kind: 'failed' } | null

/** 3f profile completion (1:1583, filled 1:1842, taken 1:2654, upload errors 1:1680/1:1704, crop 1:2506/1:1728, photo 1:1888). */
export default function ProfilePage() {
  const navigate = useNavigate()
  const { setStep, updateUser } = useSession()
  const fileRef = useRef<HTMLInputElement>(null)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [username, setUsername] = useState('')
  const [photo, setPhoto] = useState<string | null>(null)
  const [photoProblem, setPhotoProblem] = useState<PhotoProblem | null>(null)
  const [taken, setTaken] = useState(false)
  const [dialog, setDialog] = useState<Dialog>(null)
  const [loading, setLoading] = useState(false)
  const [formError, setFormError] = useState<string>()
  const cropSrc = dialog?.kind === 'crop' ? dialog.src : null

  useEffect(
    () => () => {
      if (cropSrc) URL.revokeObjectURL(cropSrc)
    },
    [cropSrc],
  )

  const filled = !!(firstName.trim() && lastName.trim() && username.trim())
  const handle = username.trim().toLowerCase()

  function pickFile() {
    fileRef.current?.click()
  }

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    const check = validateImage(file)
    if (!check.ok) {
      setDialog(null)
      setPhotoProblem(check.reason)
      return
    }
    setPhotoProblem(null)
    setDialog(
      simulatesFailure(file)
        ? { kind: 'failed' }
        : { kind: 'crop', src: URL.createObjectURL(file) },
    )
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!filled || loading) return
    setLoading(true)
    setFormError(undefined)
    try {
      const { available } = await checkUsername(handle)
      if (!available) {
        setTaken(true)
        setLoading(false)
        return
      }
      if (!photo) {
        setPhotoProblem('required')
        setLoading(false)
        return
      }
      await saveProfile({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        username: handle,
        photo,
      })
      const name = `${firstName.trim()} ${lastName.trim()}`
      updateUser({
        name,
        initials: `${firstName.trim().charAt(0)}${lastName.trim().charAt(0)}`.toUpperCase(),
        website: `creators.app/${handle}`,
      })
      setStep('website')
      void navigate('/onboarding/website')
    } catch (err) {
      if ((err as { code?: unknown } | null)?.code === 'username_taken') setTaken(true)
      else setFormError(errorMessage(err))
      setLoading(false)
    }
  }

  const problemText =
    photoProblem === 'size'
      ? t.photoTooLarge
      : photoProblem === 'type'
        ? t.photoWrongType
        : t.photoRequired

  return (
    <main className="relative flex min-h-screen items-start justify-center px-4 py-6 pt-[max(24px,calc((100vh-516px)/2))]">
      <form
        onSubmit={(e) => void onSubmit(e)}
        noValidate
        className="font-inter flex w-full max-w-[440px] flex-col rounded-2xl border border-border-default bg-surface-raised px-10 pt-[48.2px] pb-[49px] shadow-profile-card max-sm:px-6"
      >
        <h1 className="text-center text-[28px] leading-[34px] font-bold text-text-primary">
          {t.heading}
        </h1>
        <p className="mt-[23.4px] text-center text-[14px] leading-[17px] text-text-secondary">
          {t.subheading}
        </p>

        <PhotoUploader
          photo={photo}
          invalid={photoProblem === 'size' || photoProblem === 'type'}
          compact={dialog !== null}
          onPick={pickFile}
        />
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg"
          className="hidden"
          aria-label={t.addPhoto}
          onChange={onFile}
          data-testid="photo-input"
        />

        {photoProblem && (
          <p
            role="alert"
            className={cn(
              'mt-[23.9px] -mb-[0.2px] flex h-4 items-center justify-center text-[12px] leading-[15px] text-danger-text',
              photoProblem === 'required' ? 'gap-[7.2px]' : 'gap-[8.85px]',
            )}
          >
            <Icon
              name="warning"
              size={14}
              className={photoProblem === 'required' ? 'text-alert' : 'text-text-primary'}
            />
            {problemText}
          </p>
        )}

        <div
          className={cn(
            'grid grid-cols-2 gap-3',
            dialog ? 'mt-[25.73px]' : photo ? 'mt-6' : 'mt-[23.73px]',
          )}
        >
          <Field
            label={t.firstName}
            value={firstName}
            placeholder={t.firstNamePlaceholder}
            onChange={setFirstName}
            autoComplete="given-name"
          />
          <Field
            label={t.lastName}
            value={lastName}
            placeholder={t.lastNamePlaceholder}
            onChange={setLastName}
            autoComplete="family-name"
          />
        </div>

        <div className="mt-[23.73px]">
          <Field
            label={t.username}
            value={username}
            placeholder={t.usernamePlaceholder}
            invalid={taken}
            autoComplete="username"
            onChange={(v) => {
              setUsername(v.replace(/\s/g, ''))
              setTaken(false)
            }}
          />
          {taken && (
            <>
              <FieldMessage tone="error" className="mt-[5.86px]">
                {t.usernameTaken}
              </FieldMessage>
              <div className="mt-[5px] flex items-start gap-2 text-[12px] leading-[15px]">
                <span className="text-text-hint">{t.try}</span>
                {usernameSuggestions(handle, lastName).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setUsername(s)
                      setTaken(false)
                    }}
                    className="-mt-px h-[23px] cursor-pointer rounded-full bg-surface-suggestion px-2.5 text-text-strong"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <p className="mt-[23.86px] text-center text-[12px] leading-[15px] text-text-tertiary">
          {handle ? t.url(handle) : t.urlPlaceholder}
        </p>

        {formError && (
          <FieldMessage tone="error" className="mt-3 justify-center">
            {formError}
          </FieldMessage>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={loading}
          disabled={!filled}
          className={cn(
            'mt-[24.14px] w-full font-medium',
            photoProblem && 'bg-action-muted',
            photo && !photoProblem && 'bg-action-accent',
          )}
        >
          {t.continue}
        </Button>
      </form>

      {dialog?.kind === 'crop' && (
        <CropModal
          src={dialog.src}
          onCancel={() => setDialog(null)}
          onError={() => setDialog({ kind: 'failed' })}
          onSave={(dataUrl) => {
            setPhoto(dataUrl)
            setPhotoProblem(null)
            setDialog(null)
          }}
        />
      )}
      {dialog?.kind === 'failed' && (
        <FailedModal onCancel={() => setDialog(null)} onRetry={pickFile} />
      )}
    </main>
  )
}

interface FieldProps {
  label: string
  value: string
  placeholder: string
  invalid?: boolean
  autoComplete?: string
  onChange: (value: string) => void
}

/** Profile field (1:1583): 13/500 label, 6.27px gap, 56px box with 1px #E2E0E6 stroke, Inter 16. */
function Field({ label, value, placeholder, invalid, autoComplete, onChange }: FieldProps) {
  return (
    <label className="flex flex-col text-[13px] leading-4 font-medium text-text-secondary">
      {label}
      <input
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={invalid || undefined}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          'mt-[6.27px] h-14 w-full rounded-field border bg-surface-raised px-[15px] text-[16px] leading-5 font-normal text-text-primary outline-none placeholder:text-text-tertiary',
          invalid
            ? 'border-danger shadow-[inset_0_0_0_0.5px_var(--color-danger)]'
            : 'border-border-default focus:border-neutral-900 focus:shadow-[inset_0_0_0_0.5px_var(--color-neutral-900)]',
        )}
      />
    </label>
  )
}
