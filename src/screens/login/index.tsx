import React from 'react'
import { EmailPasswordScreen } from './screens/EmailPasswordScreen'
import { MenuScreen } from './screens/MenuScreen'
import { PhoneScreen } from './screens/PhoneScreen'
import { useAuthState } from './useAuthState'

export const LoginScreen = ({ navigation }: any) => {
  const auth = useAuthState()

  if (auth.method === 'menu') {
    return (
      <MenuScreen
        onSelectMethod={auth.setMethod}
        onGooglePress={async () => {
          const result = await auth.loginWithGoogle()
          if (result.success) {
            navigation.navigate('Main')
          }
        }}
        navigation={navigation}
      />
    )
  }

  if (auth.method === 'email') {
    return (
      <EmailPasswordScreen
        email={auth.email}
        password={auth.password}
        onEmailChange={auth.setEmail}
        onPasswordChange={auth.setPassword}
        onSubmit={async () => {
          const result = await auth.loginWithEmail(auth.email, auth.password)
          if (result.success) {
            navigation.navigate('Main')
          }
        }}
        onGoBack={() => auth.setMethod('menu')}
        onGooglePress={async () => {
          const result = await auth.loginWithGoogle()
          if (result.success) {
            navigation.navigate('Main')
          }
        }}
        onPhonePress={() => auth.setMethod('phone')}
        loading={auth.loading}
        error={auth.error}
        navigation={navigation}
      />
    )
  }

  if (auth.method === 'phone') {
    return (
      <PhoneScreen
        phone={auth.phone}
        onPhoneChange={auth.setPhone}
        onSubmit={async () => {
          const result = await auth.loginWithPhone(auth.phone)
          if (result.success) {
            navigation.navigate('Main')
          }
        }}
        onGoBack={() => auth.setMethod('menu')}
        onEmailPress={() => auth.setMethod('email')}
        onGooglePress={async () => {
          const result = await auth.loginWithGoogle()
          if (result.success) {
            navigation.navigate('Main')
          }
        }}
        loading={auth.loading}
        error={auth.error}
      />
    )
  }

  return null
}
