import { useQueryClient } from '@tanstack/react-query'
import {
  createContext,
  type PropsWithChildren,
  useContext,
  useState,
} from 'react'
import { toast } from 'react-hot-toast'

import {
  clearStoredSession,
  getStoredSession,
  setStoredSession,
} from '@/auth/lib/sessionStorage'
import type { AuthSession } from '@/auth/types/auth'

interface AuthSessionContextValue {
  isAuthenticated: boolean
  session: AuthSession | null
  signIn: (session: AuthSession) => void
  signOut: () => void
}

const AuthSessionContext = createContext<AuthSessionContextValue | null>(null)

export function AuthSessionProvider({ children }: PropsWithChildren) {
  const queryClient = useQueryClient()
  const [session, setSession] = useState<AuthSession | null>(() =>
    getStoredSession(),
  )

  function signIn(nextSession: AuthSession) {
    setStoredSession(nextSession)
    setSession(nextSession)
    toast.success(`Bem-vindo, ${nextSession.user.name}.`)
  }

  function signOut() {
    clearStoredSession()
    setSession(null)
    queryClient.clear()
    toast.success('Sessao encerrada com sucesso.')
  }

  return (
    <AuthSessionContext.Provider
      value={{
        isAuthenticated: Boolean(session?.access_token),
        session,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthSessionContext.Provider>
  )
}

export function useAuthSession() {
  const context = useContext(AuthSessionContext)

  if (!context) {
    throw new Error('useAuthSession must be used within AuthSessionProvider')
  }

  return context
}
