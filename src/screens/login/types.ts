
export type AuthMethod = 'menu' | 'email' | 'phone'

export interface AuthState {
  method: AuthMethod
  email: string
  password: string
  phone: string
  loading: boolean
  error: string | null
}

export interface AuthCredentials {
  email?: string
  password?: string
  phone?: string
}

export interface LoginResponse {
  success: boolean
  message?: string
  token?: string
}
