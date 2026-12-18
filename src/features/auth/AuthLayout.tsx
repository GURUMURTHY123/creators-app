import { Outlet, useLocation } from 'react-router'
import LandingPage from '../landing/LandingPage'
import { AuthFlowProvider } from './flow'

/** Sign in / sign up steps (1:1527, 1:1647) use a lighter veil; the rest (1:1550, 1:2561, …) a stronger blur. */
const SOFT_PATHS = new Set(['/auth', '/auth/phone'])

/**
 * The landing page is rendered for real behind the card (frames show it shifted 26px up),
 * covered by a white veil with a background blur: 80% / 2px on 3a, 50% / 9.3px on the other steps.
 */
export default function AuthLayout() {
  const { pathname } = useLocation()
  const soft = SOFT_PATHS.has(pathname.replace(/\/$/, '') || '/')

  return (
    <AuthFlowProvider>
      <div className="relative min-h-screen overflow-hidden bg-white">
        <div aria-hidden inert className="pointer-events-none absolute inset-x-0 top-0 h-screen overflow-hidden">
          <div className="-translate-y-[26px]">
            <LandingPage />
          </div>
        </div>
        <div
          aria-hidden
          className={
            soft
              ? 'pointer-events-none absolute inset-0 bg-white/80 backdrop-blur-[2px]'
              : 'pointer-events-none absolute inset-0 bg-white/50 backdrop-blur-[9.3px]'
          }
        />
        <Outlet />
      </div>
    </AuthFlowProvider>
  )
}
