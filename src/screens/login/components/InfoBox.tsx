import { MaterialCommunityIcons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { COLORS } from '../../../theme/colors'

interface InfoBoxProps {
  message: string
  type?: 'info' | 'warning' | 'error'
}

const typeConfig = {
  info: {
    icon: 'information-outline',
    backgroundColor: 'rgba(52, 152, 219, 0.12)',
    color: COLORS.secondary,
  },
  warning: {
    icon: 'alert-outline',
    backgroundColor: 'rgba(243, 156, 18, 0.12)',
    color: COLORS.warning,
  },
  error: {
    icon: 'alert-circle-outline',
    backgroundColor: 'rgba(231, 76, 60, 0.12)',
    color: COLORS.alert,
  },
}

export function InfoBox({ message, type = 'info' }: InfoBoxProps) {
  const config = typeConfig[type]

  return (
    <View style={[styles.box, { backgroundColor: config.backgroundColor }]}>
      <MaterialCommunityIcons name={config.icon as any} size={18} color={config.color} />
      <Text style={[styles.text, { color: COLORS.gray700 }]}>
        {message}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 12,
    marginTop: 16,
  },
  text: {
    flex: 1,
    fontSize: 13,
    marginLeft: 10,
    lineHeight: 18,
  },
})
