import type { LoginPayload, LoginResponse } from '@/auth/types/auth'
import { httpClient } from '@/shared/lib/httpClient'

export async function login(payload: LoginPayload) {
  const { data } = await httpClient.post<LoginResponse>('/auth/login', payload)

  return data
}
