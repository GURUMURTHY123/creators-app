import { useEffect, useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router'
import {
  readWebsiteTheme,
  saveWebsiteTheme,
  type SiteColor,
  type SiteFont,
} from '../../api/profile'
import { cn } from '../../components/ui/cn'
import { Icon, type IconName } from '../../components/ui/Icon'
import { useSession } from '../auth/session'
import { SitePreview } from './SitePreview'
import { COLOR_OPTIONS, FONT_OPTIONS, websiteCopy as t } from './siteTheme'

const BENEFIT_ICONS: { name: IconName; size: number; left: number; top: number }[] = [
  { name: 'image', size: 15.4, left: 1.8, top: 3.65 },
  { name: 'credit-card', size: 16.6, left: 1.2, top: 4.24 },
  { name: 'link-simple', size: 15.4, left: 1.8, top: 2.46 },
]

/** Arrow keys move focus within a radiogroup and select the radio they land on. */
function onRadioKeys(e: KeyboardEvent<HTMLDivElement>) {
  const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
  const step = keys[e.key]
  if (step === undefined) return
  const radios = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]'))
  const at = radios.findIndex((r) => r === document.activeElement)
  const next = radios[(at + step + radios.length) % radios.length]
  if (!next) return
  e.preventDefault()
  next.focus()
  next.click()
}

/** Row heights and gaps measured from the font list (1:1909). */
const FONT_ROWS = [
  { h: 44.5, gap: 0 },
  { h: 43, gap: 11.25 },
  { h: 44, gap: 11 },
  { h: 43, gap: 11 },
]

/** 3g website preview and customise (1:1909). */
export default function WebsitePage() {
  const navigate = useNavigate()
  const { user, setStep } = useSession()
  const [theme, setTheme] = useState(readWebsiteTheme)

  useEffect(() => {
    void saveWebsiteTheme(theme)
  }, [theme])

  function choose(next: Partial<typeof theme>) {
    setTheme((prev) => ({ ...prev, ...next }))
  }

  function finish() {
    setStep('done')
    void navigate('/bookings')
  }

  return (
    <main className="mx-auto min-h-[1168px] w-full max-w-[1440px] bg-surface-raised px-4 pt-10 pb-12 font-inter md:px-12">
      <header className="text-center">
        <h1 className="text-[30px] leading-9 font-bold text-text-primary">{t.title}</h1>
        <p className="mt-[2.5px] text-[15px] leading-[19px] text-text-secondary">{t.subtitle}</p>
      </header>

      <div className="mt-[42.5px] flex flex-col gap-6 xl:flex-row xl:gap-[23px]">
        <div className="shrink-0">
          <SitePreview
            color={theme.color}
            font={theme.font}
            handle={user?.website || 'creators.app/aanya'}
          />
        </div>

        <div className="mt-1 flex w-full max-w-[512px] flex-col gap-[13px]">
          <section className="h-[574px] rounded-[16px] border border-border-default bg-surface-raised px-[28px] pt-[28.27px] shadow-profile-card">
            <h2 className="text-[20px] leading-6 font-bold text-text-primary">{t.panelTitle}</h2>
            <p className="mt-[23.46px] text-[13px] leading-4 text-text-secondary">{t.panelHint}</p>

            <div role="radiogroup" aria-label={t.color} onKeyDown={onRadioKeys}>
              <p className="mt-[24px] text-[13px] leading-4 font-medium text-text-secondary">
                {t.color}
              </p>
              <div className="mt-[24.27px] flex gap-4">
                {COLOR_OPTIONS.map((c) => {
                  const selected = theme.color === c.id
                  return (
                    <button
                      key={c.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => choose({ color: c.id as SiteColor })}
                      className="flex h-[67.5px] w-12 cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
                    >
                      <span
                        className={cn(
                          'mt-px flex size-[46px] items-center justify-center rounded-full border-2',
                          selected ? 'border-text-strong' : 'border-transparent',
                        )}
                      >
                        <span
                          className="size-9 rounded-full"
                          style={{ backgroundColor: `var(--color-site-${c.id})` }}
                        />
                      </span>
                      <span className="mt-[6.5px] text-[11px] leading-[14px] whitespace-nowrap text-text-tertiary">
                        {c.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div role="radiogroup" aria-label={t.font} onKeyDown={onRadioKeys}>
              <p className="mt-[23.23px] text-[13px] leading-4 font-medium text-text-secondary">
                {t.font}
              </p>
              <div className="mt-[25.02px] flex flex-col">
                {FONT_OPTIONS.map((f, i) => {
                  const selected = theme.font === f.id
                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => choose({ font: f.id as SiteFont })}
                      style={{ height: FONT_ROWS[i]?.h, marginTop: FONT_ROWS[i]?.gap }}
                      className={cn(
                        'flex w-full cursor-pointer items-center rounded-[9.5px] bg-surface-chip pl-[14.5px] text-left',
                        selected
                          ? 'border-[1.5px] border-text-strong'
                          : 'border border-border-default',
                      )}
                    >
                      <span
                        className="w-[34px] text-[18px] leading-6 text-text-primary"
                        style={{ fontFamily: f.family }}
                      >
                        Aa
                      </span>
                      <span className="text-[13px] leading-4 text-text-primary">{f.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </section>

          <section className="h-[172px] rounded-[16px] border border-border-default bg-surface-raised px-[28px] pt-[27.32px] shadow-profile-card">
            <ul className="flex flex-col gap-[23px]">
              {BENEFIT_ICONS.map((icon, i) => {
                const text = t.benefits[i]
                return (
                  <li
                    key={text}
                    className="relative h-5 pl-[31px] text-[16px] leading-5 text-text-secondary"
                  >
                    <span
                      className="absolute text-icon-primary"
                      style={{ left: icon.left, top: icon.top }}
                    >
                      <Icon name={icon.name} size={icon.size} />
                    </span>
                    {text}
                  </li>
                )
              })}
            </ul>
          </section>
        </div>
      </div>

      <div className="mt-[42px] flex flex-wrap gap-[17.5px]">
        <button
          type="button"
          onClick={finish}
          className="h-16 w-[278px] cursor-pointer rounded-[8px] bg-action-accent text-[16px] leading-5 font-medium text-text-inverse focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          {t.complete}
        </button>
        <button
          type="button"
          onClick={finish}
          className="mt-[0.5px] h-[63px] w-[216px] cursor-pointer rounded-[8px] border border-border-default bg-action-secondary text-[16px] leading-5 text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          {t.skip}
        </button>
      </div>
    </main>
  )
}
