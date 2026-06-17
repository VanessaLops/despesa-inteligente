
import { MaterialCommunityIcons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

import { Product } from '../types'
import { COLORS } from '../theme/colors'
import { getCategoryMeta } from '../utils/categoryMeta'
import { formatDateBR, getExpiryInfo } from '../utils/productStatus'

interface Props {
  product: Product
  onPress?: () => void
}

export const ProductCard = ({ product, onPress }: Props) => {
  const cat = getCategoryMeta(product.category)
  const expiry = getExpiryInfo(product.expiryDate)

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.7} onPress={onPress}>
      
      <View style={[styles.statusStrip, { backgroundColor: expiry.color }]} />
      
      <View style={[styles.iconBox, { backgroundColor: cat.color + '1A' }]}>
        <MaterialCommunityIcons name={cat.icon as any} size={26} color={cat.color} />
      </View>
      
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>

        <Text style={styles.meta}>
          {cat.label} · {product.quantity} {product.unit}
        </Text>
        
        <View style={styles.expiryRow}>
          <MaterialCommunityIcons name="calendar-clock" size={14} color={COLORS.gray500} />
          <Text style={styles.expiryDate}>{formatDateBR(product.expiryDate)}</Text>
        </View>
      </View>
      
      <View style={styles.right}>
        <View style={[styles.badge, { backgroundColor: expiry.color + '1A' }]}>
          <Text style={[styles.badgeText, { color: expiry.color }]}>{expiry.label}</Text>
        </View>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingVertical: 14,
    paddingRight: 14,
    paddingLeft: 18,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  statusStrip: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 5,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.gray800,
    marginBottom: 2,
  },
  meta: {
    fontSize: 13,
    color: COLORS.gray600,
    marginBottom: 6,
  },
  expiryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  expiryDate: {
    fontSize: 12,
    color: COLORS.gray500,
    marginLeft: 4,
  },
  right: {
    marginLeft: 8,
    alignItems: 'flex-end',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    maxWidth: 100,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
})
