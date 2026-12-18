export type Step = 'anon' | 'verify' | 'profile' | 'website' | 'done'

/** Where each onboarding step lives. */
export const STEP_PATHS: Record<Step, string> = {
  anon: '/auth',
  verify: '/auth/verify',
  profile: '/onboarding/profile',
  website: '/onboarding/website',
  done: '/bookings',
}
