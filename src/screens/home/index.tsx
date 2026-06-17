
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import React, { useMemo, useState } from 'react'
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { ProductCard } from '../../components/ProductCard'
import { useLocalProducts, useLocalNotifications } from '../../database'
import { COLORS } from '../../theme/colors'
import { StorageLocation } from '../../types'
import { LOCATION_META } from '../../utils/categoryMeta'
import { getExpiryInfo } from '../../utils/productStatus'

const LOCATIONS: StorageLocation[] = ['geladeira', 'freezer', 'despensa']

export const HomeScreen = ({ navigation }: any) => {
  const [filter, setFilter] = useState<StorageLocation>('geladeira')
  const { products: allProducts } = useLocalProducts()
  const { unreadCount } = useLocalNotifications()

  const firstName = 'Usuário'

  const stats = useMemo(() => {
    let proximos = 0
    let vencidos = 0
    allProducts.forEach((p) => {
      const s = getExpiryInfo(p.expiryDate).status
      if (s === 'proximo') proximos++
      if (s === 'vencido') vencidos++
    })
    return { total: allProducts.length, proximos, vencidos }
  }, [allProducts])

  const products = useMemo(
    () =>
      allProducts
        .filter((p) => p.location === filter)
        .sort(
          (a, b) =>
            new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
        ),
    [allProducts, filter]
  )

  const countByLocation = (loc: StorageLocation) =>
    allProducts.filter((p) => p.location === loc).length

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Olá, {firstName} 👋</Text>
          <Text style={styles.subtitle}>Confira sua despensa</Text>
        </View>
        
        <TouchableOpacity
          style={styles.bellBtn}
          onPress={() => navigation.navigate('Notifications')}
        >
          <Ionicons name="notifications-outline" size={24} color={COLORS.gray800} />
          {unreadCount > 0 && (
            <View style={styles.bellBadge}>
              <Text style={styles.bellBadgeText}>{unreadCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        
        <View style={styles.statsRow}>
          <StatCard
            icon="cube-outline"
            value={stats.total}
            label="Produtos"
            color={COLORS.secondary}
          />
          <StatCard
            icon="alert-circle-outline"
            value={stats.proximos}
            label="Vencendo"
            color={COLORS.warning}
          />
          <StatCard
            icon="close-circle-outline"
            value={stats.vencidos}
            label="Vencidos"
            color={COLORS.danger}
          />
        </View>
        
        <Text style={styles.sectionTitle}>Onde guardar</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filters}
          contentContainerStyle={styles.filtersContent}
        >
          {LOCATIONS.map((loc) => {
            const meta = LOCATION_META[loc]
            const active = filter === loc
            return (
              <TouchableOpacity
                key={loc}
                activeOpacity={0.8}
                style={[
                  styles.chip,
                  active && { backgroundColor: meta.color, borderColor: meta.color },
                ]}
                onPress={() => setFilter(loc)}
              >
                <MaterialCommunityIcons
                  name={meta.icon as any}
                  size={18}
                  color={active ? COLORS.white : meta.color}
                />
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {meta.label}
                </Text>
                <View
                  style={[
                    styles.chipCount,
                    active && { backgroundColor: 'rgba(255,255,255,0.25)' },
                  ]}
                >
                  <Text
                    style={[
                      styles.chipCountText,
                      active && { color: COLORS.white },
                    ]}
                  >
                    {countByLocation(loc)}
                  </Text>
                </View>
              </TouchableOpacity>
            )
          })}
        </ScrollView>
        
        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>
            {LOCATION_META[filter].label}
          </Text>
          <Text style={styles.listCount}>{products.length} itens</Text>
        </View>

        <View style={styles.list}>
          {products.length > 0 ? (
            products.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onPress={() => {}}
              />
            ))
          ) : (
            <View style={styles.empty}>
              <MaterialCommunityIcons
                name="fridge-alert-outline"
                size={48}
                color={COLORS.gray400}
              />
              <Text style={styles.emptyText}>Nenhum produto aqui ainda</Text>
            </View>
          )}
        </View>
        
        <View style={{ height: 90 }} />
      </ScrollView>
      
      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('Scanner')}
      >
        <MaterialCommunityIcons name="barcode-scan" size={26} color={COLORS.white} />
      </TouchableOpacity>
    </View>
  )
}

const StatCard = ({
  icon,
  value,
  label,
  color,
}: {
  icon: string
  value: number
  label: string
  color: string
}) => (
  <View style={styles.statCard}>
    <View style={[styles.statIcon, { backgroundColor: color + '1A' }]}>
      <Ionicons name={icon as any} size={20} color={color} />
    </View>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray100,
    paddingTop: (StatusBar.currentHeight || 24) + 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 18,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.gray800,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.gray600,
    marginTop: 2,
  },
  bellBtn: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  bellBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.alert,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  bellBadgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.gray800,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.gray600,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.gray800,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  filters: {
    marginBottom: 24,
  },
  filtersContent: {
    paddingHorizontal: 20,
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.gray200,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.gray700,
    marginLeft: 8,
  },
  chipTextActive: {
    color: COLORS.white,
  },
  chipCount: {
    marginLeft: 8,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.gray100,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  chipCountText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.gray700,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 20,
  },
  listCount: {
    fontSize: 13,
    color: COLORS.gray500,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: 20,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.gray500,
    marginTop: 12,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
})
