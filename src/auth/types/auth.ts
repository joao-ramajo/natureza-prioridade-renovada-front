export interface LoginPayload {
  email: string
  password: string
}

export interface SessionUser {
  email: string
  name: string
}

export interface AuthSession {
  access_token: string
  token_type: string
  user: SessionUser
}

export type LoginResponse = AuthSession
