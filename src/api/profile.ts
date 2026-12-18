import { ApiError, delay, load, save } from './client'
import { TAKEN_USERNAMES } from './seed'
import type { Profile } from './types'

export async function checkUsername(username: string): Promise<{ available: boolean }> {
  await delay()
  return { available: !TAKEN_USERNAMES.includes(username.trim().toLowerCase()) }
}

export async function saveProfile(profile: Profile): Promise<Profile> {
  await delay()
  if (TAKEN_USERNAMES.includes(profile.username.trim().toLowerCase())) {
    throw new ApiError('username_taken', 'Username is already taken.')
  }
  save('profile', profile)
  return profile
}

export const SITE_COLORS = ['purple', 'charcoal', 'orange', 'red'] as const
export const SITE_FONTS = ['geist', 'figtree', 'dm-sans', 'urbanist'] as const
export type SiteColor = (typeof SITE_COLORS)[number]
export type SiteFont = (typeof SITE_FONTS)[number]
export interface WebsiteTheme {
  color: SiteColor
  font: SiteFont
}

export const DEFAULT_WEBSITE_THEME: WebsiteTheme = { color: 'purple', font: 'geist' }

function isWebsiteTheme(v: unknown): v is WebsiteTheme {
  if (typeof v !== 'object' || v === null) return false
  const { color, font } = v as Record<string, unknown>
  return SITE_COLORS.includes(color as SiteColor) && SITE_FONTS.includes(font as SiteFont)
}

export async function saveWebsiteTheme(theme: WebsiteTheme): Promise<WebsiteTheme> {
  await delay()
  save('website-theme', theme)
  return theme
}

/** Synchronous read so the step can start with the saved choice. */
export function readWebsiteTheme(): WebsiteTheme {
  return load<WebsiteTheme>('website-theme', DEFAULT_WEBSITE_THEME, isWebsiteTheme)
}
