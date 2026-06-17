import { MaterialCommunityIcons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, TextInput, View } from 'react-native'
import { COLORS } from '../../../theme/colors'

interface AuthInputProps {
  label: string
  placeholder: string
  value: string
  onChangeText: (text: string) => void
  icon?: string
  keyboardType?: 'default' | 'email-address' | 'phone-pad'
  secureTextEntry?: boolean
  countryCode?: string
  error?: string
}

export function AuthInput({
  label,
  placeholder,
  value,
  onChangeText,
  icon,
  keyboardType = 'default',
  secureTextEntry = false,
  countryCode,
  error,
}: AuthInputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputWrapper, error ? styles.inputError : undefined]}>
        {icon && (
          <MaterialCommunityIcons name={icon as any} size={20} color={COLORS.gray500} />
        )}
        {countryCode && <Text style={styles.countryCode}>{countryCode}</Text>}
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          placeholderTextColor={COLORS.gray500}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.gray800,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  inputError: {
    borderColor: COLORS.alert,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: COLORS.gray800,
  },
  countryCode: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.gray700,
  },
  errorText: {
    fontSize: 12,
    color: COLORS.alert,
    marginTop: 6,
  },
})
