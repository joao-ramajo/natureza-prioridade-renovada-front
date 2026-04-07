import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { useAuthSession } from '@/auth/context/AuthSessionContext'

export function ProtectedRoute() {
  const location = useLocation()
  const { isAuthenticated } = useAuthSession()

  if (!isAuthenticated) {
    return <Navigate replace state={{ from: location }} to="/login" />
  }

  return <Outlet />
}
