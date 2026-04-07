import { Navigate, Outlet } from 'react-router-dom'

import { useAuthSession } from '@/auth/context/AuthSessionContext'

export function GuestRoute() {
  const { isAuthenticated } = useAuthSession()

  if (isAuthenticated) {
    return <Navigate replace to="/" />
  }

  return <Outlet />
}
