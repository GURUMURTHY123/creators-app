import { Navigate, Outlet } from 'react-router'
import { useSession } from './session'
import { STEP_PATHS, type Step } from './steps-map'

/** Renders its children only while the session is on one of `allow`; otherwise redirects to the right step. */
export function RequireStep({ allow }: { allow: Step[] }) {
  const { step } = useSession()
  if (!allow.includes(step)) return <Navigate to={STEP_PATHS[step]} replace />
  return <Outlet />
}
