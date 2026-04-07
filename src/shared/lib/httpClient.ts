import axios from 'axios'

import { getStoredSession } from '@/auth/lib/sessionStorage'
import { env } from '@/shared/config/env'

export const httpClient = axios.create({
  baseURL: env.apiBaseUrl,
  headers: {
    'X-Api-Key': env.apiKey,
  },
})

httpClient.interceptors.request.use((config) => {
  const session = getStoredSession()

  if (!session?.access_token) {
    return config
  }

  config.headers.Authorization = `${session.token_type} ${session.access_token}`

  return config
})
