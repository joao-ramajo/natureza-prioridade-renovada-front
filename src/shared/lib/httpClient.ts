import axios from 'axios'

import { env } from '@/shared/config/env'

export const httpClient = axios.create({
  baseURL: env.apiBaseUrl,
  headers: {
    'X-Api-Key': env.apiKey,
  },
})
