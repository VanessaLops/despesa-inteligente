import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { COLORS } from '../../../theme/colors'
import { hexToRgba } from '../utils/colors'

interface OptionCardProps {
  icon: string
  title: string
  description: string
  onPress: () => void
  color: string
}

export function OptionCard({
  icon,
  title,
  description,
  onPress,
  color,
}: OptionCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <View style={[styles.iconBox, { backgroundColor: hexToRgba(color, 8) }]}>
        <MaterialCommunityIcons name={icon as any} size={32} color={color} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
      <Ionicons name="chevron-forward" size={24} color={COLORS.gray400} />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.gray800,
  },
  description: {
    fontSize: 13,
    color: COLORS.gray600,
    marginTop: 2,
  },
})
