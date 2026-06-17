import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import React from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { COLORS } from '../../../theme/colors'
import { AuthButton } from '../components/AuthButton'
import { AuthDivider } from '../components/AuthDivider'
import { AuthInput } from '../components/AuthInput'
import { InfoBox } from '../components/InfoBox'

interface PhoneScreenProps {
  phone: string
  onPhoneChange: (text: string) => void
  onSubmit: () => void
  onGoBack: () => void
  onEmailPress: () => void
  onGooglePress: () => void
  loading: boolean
  error: string | null
}

export function PhoneScreen({
  phone,
  onPhoneChange,
  onSubmit,
  onGoBack,
  onEmailPress,
  onGooglePress,
  loading,
  error,
}: PhoneScreenProps) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      
      <TouchableOpacity style={styles.backBtn} onPress={onGoBack}>
        <Ionicons name="chevron-back" size={28} color={COLORS.gray800} />
      </TouchableOpacity>
      
      <View style={styles.header}>
        <Text style={styles.title}>Telefone</Text>
        <Text style={styles.subtitle}>Receba um código via SMS</Text>
      </View>
      
      <View style={styles.form}>
        {error && (
          <View style={styles.errorBox}>
            <MaterialCommunityIcons name="alert-circle" size={18} color={COLORS.alert} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <AuthInput
          label="Número de Telefone"
          placeholder="(11) 9 9999-9999"
          value={phone}
          onChangeText={onPhoneChange}
          keyboardType="phone-pad"
          countryCode="🇧🇷 +55"
        />
        
        <AuthButton
          title="Enviar Código"
          onPress={onSubmit}
          loading={loading}
          variant="primary"
        />
        
        <InfoBox
          message="Você receberá um código via SMS para confirmar seu número"
          type="info"
        />
      </View>
      
      <AuthDivider />
      
      <AuthButton
        title="Usar Email/Senha"
        onPress={onEmailPress}
        variant="secondary"
      />

      <AuthButton
        title="Usar Google"
        onPress={onGooglePress}
        variant="secondary"
      />

      <View style={{ height: 30 }} />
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
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.gray800,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.gray600,
  },
  form: {
    marginBottom: 8,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(231, 76, 60, 0.12)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.alert,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.gray700,
    marginLeft: 10,
  },
})
