import { MaterialCommunityIcons } from '@expo/vector-icons'
import React from 'react'
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

import { COLORS } from '../theme/colors'

interface Props {
  title: string
  subtitle?: string
  onBack?: () => void
  right?: React.ReactNode
}

export const ScreenHeader = ({ title, subtitle, onBack, right }: Props) => (
  <View style={styles.wrap}>
    
    {onBack && (
      <TouchableOpacity style={styles.backBtn} activeOpacity={0.7} onPress={onBack}>
        <MaterialCommunityIcons name="chevron-left" size={26} color={COLORS.gray800} />
      </TouchableOpacity>
    )}
    
    <View style={styles.titleRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {right}
    </View>
  </View>
)

const styles = StyleSheet.create({
  wrap: {
    paddingTop: (StatusBar.currentHeight || 24) + 12,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  backBtn: {
    width: 40,
    height: 40,
    marginLeft: -8,
    marginBottom: 2,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.gray800,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.gray600,
    marginTop: 2,
  },
})
