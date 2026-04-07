import { CssBaseline, ThemeProvider } from '@mui/material'
import { QueryClientProvider } from '@tanstack/react-query'
import type { PropsWithChildren } from 'react'

import { theme } from '@/app/theme/theme'
import { AuthSessionProvider } from '@/auth/context/AuthSessionContext'
import { AppToaster } from '@/shared/components/AppToaster'
import { queryClient } from '@/shared/lib/queryClient'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <AuthSessionProvider>{children}</AuthSessionProvider>
      </QueryClientProvider>
      <AppToaster />
    </ThemeProvider>
  )
}
