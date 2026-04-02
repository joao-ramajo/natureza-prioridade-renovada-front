export interface SessionUser {
  email: string
  name: string
}

export interface LoginResponse {
  access_token: string
  token_type: string
  user: SessionUser
}
