import { MaterialCommunityIcons } from '@expo/vector-icons'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'

import { ForgotPasswordScreen } from './src/screens/forgot-password/index'
import { HomeScreen } from './src/screens/home/index'
import { LoginScreen } from './src/screens/login/index'
import { NotificationsScreen } from './src/screens/notifications/index'
import { ProfileScreen } from './src/screens/profile/index'
import { PurchasesScreen } from './src/screens/purchases/index'
import { ScannerScreen } from './src/screens/scanner/index'
import { SignupScreen } from './src/screens/signup/index'

import { COLORS } from './src/theme/colors'

const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()

const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: COLORS.primary,
      tabBarInactiveTintColor: COLORS.gray400,
      tabBarStyle: {
        backgroundColor: COLORS.white,
        borderTopColor: COLORS.gray200,
        borderTopWidth: 1,
        paddingBottom: 8,
        paddingTop: 8,
        height: 60,
      },
    }}
  >
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{
        tabBarLabel: 'Home',
        tabBarIcon: ({ color, size }: { color: string; size: number }) => (
          <MaterialCommunityIcons name="home-variant" size={size} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="Compras"
      component={PurchasesScreen}
      options={{
        tabBarLabel: 'Compras',
        tabBarIcon: ({ color, size }: { color: string; size: number }) => (
          <MaterialCommunityIcons name="cart-outline" size={size} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{
        tabBarLabel: 'Perfil',
        tabBarIcon: ({ color, size }: { color: string; size: number }) => (
          <MaterialCommunityIcons name="account-outline" size={size} color={color} />
        ),
      }}
    />
  </Tab.Navigator>
)

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="Main" component={TabNavigator} />

        <Stack.Group screenOptions={{ presentation: 'modal' }}>
          <Stack.Screen name="Scanner" component={ScannerScreen} />
          <Stack.Screen name="Notifications" component={NotificationsScreen} />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  )
}
