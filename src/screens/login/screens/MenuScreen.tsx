import { MaterialCommunityIcons } from '@expo/vector-icons'
import React from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { COLORS } from '../../../theme/colors'
import { OptionCard } from '../components/OptionCard'
import { AuthMethod } from '../types'

interface MenuScreenProps {
  onSelectMethod: (method: AuthMethod) => void
  onGooglePress: () => void
  navigation: any
}

export function MenuScreen({
  onSelectMethod,
  onGooglePress,
  navigation,
}: MenuScreenProps) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      
      <View style={styles.header}>
        <View style={styles.iconBox}>
          <MaterialCommunityIcons name="leaf" size={52} color={COLORS.primary} />
        </View>
        <Text style={styles.title}>Despensa Inteligente</Text>
        <Text style={styles.subtitle}>Controle sua despensa com inteligência</Text>
      </View>
      
      <View style={styles.optionsContainer}>
        <OptionCard
          icon="email-outline"
          title="Email/Senha"
          description="Use seu email e senha"
          color={COLORS.secondary}
          onPress={() => onSelectMethod('email')}
        />

        <OptionCard
          icon="google"
          title="Google"
          description="Conectar com Google"
          color="#4285F4"
          onPress={onGooglePress}
        />

        <OptionCard
          icon="phone-outline"
          title="Telefone"
          description="Receber SMS com código"
          color={COLORS.alert}
          onPress={() => onSelectMethod('phone')}
        />
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>Não tem conta?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
          <Text style={styles.signupLink}>Cadastre-se agora</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray100,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 50,
  },
  iconBox: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: 'rgba(46, 204, 113, 0.14)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.gray800,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.gray600,
    textAlign: 'center',
  },
  optionsContainer: {
    marginBottom: 50,
  },
  footer: {
    alignItems: 'center',
    marginTop: 40,
  },
  footerText: {
    fontSize: 14,
    color: COLORS.gray600,
  },
  signupLink: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 6,
  },
})
