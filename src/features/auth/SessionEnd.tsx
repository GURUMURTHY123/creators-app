import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { resetDemo } from '../../api/demo'
import { useSession } from './session'

/**
 * Sign out and Reset demo data are routes, not click handlers: pages with unsaved changes can
 * block the navigation, and the session or storage must only be cleared once it goes through.
 */
export function SignOutRoute() {
  const { signOut } = useSession()
  const navigate = useNavigate()
  useEffect(() => {
    signOut()
    void navigate('/auth', { replace: true })
  }, [signOut, navigate])
  return null
}

export function ResetRoute() {
  useEffect(() => {
    resetDemo()
    window.location.replace('/')
  }, [])
  return null
}
