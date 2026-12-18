import { createBrowserRouter, Navigate } from 'react-router'
import AuthLayout from './features/auth/AuthLayout'
import { ResetRoute, SignOutRoute } from './features/auth/SessionEnd'
import { RequireStep } from './features/auth/RequireStep'
import CreateStep from './features/auth/steps/CreateStep'
import EmailStep from './features/auth/steps/EmailStep'
import ForgotSentStep from './features/auth/steps/ForgotSentStep'
import ForgotStep from './features/auth/steps/ForgotStep'
import PasswordStep from './features/auth/steps/PasswordStep'
import PhoneStep from './features/auth/steps/PhoneStep'
import VerifyStep from './features/auth/steps/VerifyStep'
import AppShell from './features/bookings/AppShell'
import AvailabilityPage from './features/bookings/availability/AvailabilityPage'
import CallsPage from './features/bookings/CallsPage'
import PricingPage from './features/bookings/PricingPage'
import LandingPage from './features/landing/LandingPage'
import ProfilePage from './features/onboarding/ProfilePage'
import WebsitePage from './features/onboarding/WebsitePage'

export const routes = [
  { path: '/', element: <LandingPage /> },
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      {
        element: <RequireStep allow={['anon']} />,
        children: [
          { index: true, element: <EmailStep /> },
          { path: 'phone', element: <PhoneStep /> },
          { path: 'password', element: <PasswordStep /> },
          { path: 'forgot', element: <ForgotStep /> },
          { path: 'forgot/sent', element: <ForgotSentStep /> },
          { path: 'create', element: <CreateStep /> },
        ],
      },
      {
        element: <RequireStep allow={['verify']} />,
        children: [{ path: 'verify', element: <VerifyStep /> }],
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        element: <RequireStep allow={['profile']} />,
        children: [{ path: '/onboarding/profile', element: <ProfilePage /> }],
      },
    ],
  },
  {
    element: <RequireStep allow={['website']} />,
    children: [{ path: '/onboarding/website', element: <WebsitePage /> }],
  },
  {
    element: <RequireStep allow={['done']} />,
    children: [
      {
        path: '/bookings',
        element: <AppShell />,
        children: [
          { index: true, element: <CallsPage /> },
          { path: 'availability', element: <AvailabilityPage /> },
          { path: 'pricing', element: <PricingPage /> },
        ],
      },
    ],
  },
  { path: '/signout', element: <SignOutRoute /> },
  { path: '/reset', element: <ResetRoute /> },
  { path: '*', element: <Navigate to="/" replace /> },
]

export const router = createBrowserRouter(routes)
