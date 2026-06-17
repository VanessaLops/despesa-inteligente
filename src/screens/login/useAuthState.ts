
import { useState, useCallback } from 'react'
import { AuthState, AuthMethod, LoginResponse } from './types'

const initialState: AuthState = {
  method: 'menu',
  email: '',
  password: '',
  phone: '',
  loading: false,
  error: null,
}

export function useAuthState() {
  const [state, setState] = useState<AuthState>(initialState)

  const setMethod = useCallback((method: AuthMethod) => {
    setState((prev) => ({ ...prev, method, error: null }))
  }, [])

  const setEmail = useCallback((email: string) => {
    setState((prev) => ({ ...prev, email, error: null }))
  }, [])

  const setPassword = useCallback((password: string) => {
    setState((prev) => ({ ...prev, password, error: null }))
  }, [])

  const setPhone = useCallback((phone: string) => {
    setState((prev) => ({ ...prev, phone, error: null }))
  }, [])

  const loginWithEmail = useCallback(
    async (email: string, password: string): Promise<LoginResponse> => {
      if (!email || !password) {
        setState((prev) => ({
          ...prev,
          error: 'Preencha email e senha',
        }))
        return { success: false }
      }

      if (!email.includes('@')) {
        setState((prev) => ({
          ...prev,
          error: 'Email inválido',
        }))
        return { success: false }
      }

      setState((prev) => ({ ...prev, loading: true, error: null }))

      try {

        await new Promise((resolve) => setTimeout(resolve, 1500))
        setState((prev) => ({ ...prev, loading: false }))
        return { success: true, token: 'mock_token_' + Date.now() }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Erro ao fazer login'
        setState((prev) => ({
          ...prev,
          loading: false,
          error: message,
        }))
        return { success: false, message }
      }
    },
    []
  )

  const loginWithGoogle = useCallback(async (): Promise<LoginResponse> => {
    setState((prev) => ({ ...prev, loading: true, error: null }))

    try {

      await new Promise((resolve) => setTimeout(resolve, 1500))
      setState((prev) => ({ ...prev, loading: false }))
      return { success: true, token: 'mock_google_' + Date.now() }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao fazer login com Google'
      setState((prev) => ({
        ...prev,
        loading: false,
        error: message,
      }))
      return { success: false, message }
    }
  }, [])

  const loginWithPhone = useCallback(
    async (phone: string): Promise<LoginResponse> => {
      if (!phone) {
        setState((prev) => ({
          ...prev,
          error: 'Preencha o número de telefone',
        }))
        return { success: false }
      }

      setState((prev) => ({ ...prev, loading: true, error: null }))

      try {

        await new Promise((resolve) => setTimeout(resolve, 1500))
        setState((prev) => ({ ...prev, loading: false }))
        return { success: true, token: 'mock_phone_' + Date.now() }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Erro ao fazer login com telefone'
        setState((prev) => ({
          ...prev,
          loading: false,
          error: message,
        }))
        return { success: false, message }
      }
    },
    []
  )

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }))
  }, [])

  return {
    ...state,
    setMethod,
    setEmail,
    setPassword,
    setPhone,
    clearError,
    loginWithEmail,
    loginWithGoogle,
    loginWithPhone,
  }
}
