import { useMutation, useQuery } from '@apollo/client'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { LOGIN, LOGOUT, SIGNUP } from '../mutations/auth'
import { GET_ME } from '../queries/user'

export function useAuth() {
  const { data, loading, error, refetch } = useQuery(GET_ME, {
    errorPolicy: 'ignore',
  })

  const [signupMutation] = useMutation(SIGNUP)
  const [loginMutation] = useMutation(LOGIN)
  const [logoutMutation] = useMutation(LOGOUT)

  const signup = async (email: string, password: string, name: string) => {
    const result = await signupMutation({
      variables: { email, password, name },
    })

    if (result.data?.auth_signup) {
      await AsyncStorage.setItem('auth_token', result.data.auth_signup.token)
      return { success: true, user: result.data.auth_signup.user }
    }

    return { success: false, error: result.errors?.[0]?.message }
  }

  const login = async (email: string, password: string) => {
    const result = await loginMutation({
      variables: { email, password },
    })

    if (result.data?.auth_login) {
      await AsyncStorage.setItem('auth_token', result.data.auth_login.token)
      return { success: true, user: result.data.auth_login.user }
    }

    return { success: false, error: result.errors?.[0]?.message }
  }

  const logout = async () => {
    await logoutMutation()
    await AsyncStorage.removeItem('auth_token')
    return { success: true }
  }

  return {
    user: data?.me,
    loading,
    error,
    signup,
    login,
    logout,
    refetch,
  }
}
