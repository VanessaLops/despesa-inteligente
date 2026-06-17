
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

import { ScreenHeader } from '../../components/ScreenHeader'
import { useLocalProducts, useLocalShopping } from '../../database'
import { COLORS } from '../../theme/colors'
import { getCategoryMeta } from '../../utils/categoryMeta'
import {
  getReasonMeta,
  getStock,
  getStockSummary,
} from '../../utils/inventory'

type Tab = 'estoque' | 'lista'

export const PurchasesScreen = ({ navigation }: any) => {
  const [tab, setTab] = useState<Tab>('estoque')
  const { products } = useLocalProducts()
  const { items: shopping, toggle } = useLocalShopping()

  const stock = useMemo(() => getStock(products), [products])
  const summary = useMemo(() => getStockSummary(products), [products])

  const toggleBought = async (id: string) => {
    await toggle(id)
  }

  const pending = shopping.filter((i) => !i.bought).length

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <ScreenHeader title="Compras" subtitle="Seu estoque e o que falta comprar" />
      
      <View style={styles.segment}>
        <SegmentBtn
          label="Estoque"
          active={tab === 'estoque'}
          onPress={() => setTab('estoque')}
        />
        <SegmentBtn
          label={`Lista${pending > 0 ? ` (${pending})` : ''}`}
          active={tab === 'lista'}
          onPress={() => setTab('lista')}
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        
        {tab === 'estoque' && (
          <>
            
            <View style={styles.summaryCard}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryValue}>{summary.distinct}</Text>
                <Text style={styles.summaryLabel}>Tipos de produto</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryItem}>
                <Text style={styles.summaryValue}>{summary.units}</Text>
                <Text style={styles.summaryLabel}>Unidades no total</Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Tenho em casa</Text>

            {stock.map((s) => {
              const cat = getCategoryMeta(s.category)
              return (
                <View key={`${s.name}-${s.unit}`} style={styles.stockCard}>
                  <View style={[styles.iconBox, { backgroundColor: cat.color + '1A' }]}>
                    <MaterialCommunityIcons name={cat.icon as any} size={24} color={cat.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.itemName}>{s.name}</Text>
                    <Text style={styles.itemMeta}>{cat.label}</Text>
                  </View>
                  
                  <View style={styles.qtyPill}>
                    <Text style={styles.qtyPillText}>
                      {s.total} {s.unit}
                    </Text>
                  </View>
                </View>
              )
            })}
          </>
        )}
        
        {tab === 'lista' && (
          <>
            <View style={styles.listInfo}>
              <MaterialCommunityIcons name="lightbulb-on-outline" size={18} color={COLORS.warning} />
              <Text style={styles.listInfoText}>
                Sugerimos itens vencidos ou acabando. Marque o que já comprou.
              </Text>
            </View>

            {shopping.map((item) => {
              const cat = getCategoryMeta(item.category)
              const reason = getReasonMeta(item.reason)
              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.shopCard}
                  activeOpacity={0.7}
                  onPress={() => toggleBought(item.id)}
                >
                  
                  <View
                    style={[
                      styles.checkbox,
                      item.bought && { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
                    ]}
                  >
                    {item.bought && <Ionicons name="checkmark" size={16} color={COLORS.white} />}
                  </View>

                  <View style={[styles.iconBoxSm, { backgroundColor: cat.color + '1A' }]}>
                    <MaterialCommunityIcons name={cat.icon as any} size={20} color={cat.color} />
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={[styles.itemName, item.bought && styles.itemNameDone]}>
                      {item.name}
                    </Text>
                    <View style={[styles.reasonBadge, { backgroundColor: reason.color + '1A' }]}>
                      <Text style={[styles.reasonText, { color: reason.color }]}>
                        {reason.label}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              )
            })}

            {shopping.length === 0 && (
              <View style={styles.empty}>
                <MaterialCommunityIcons name="cart-check" size={48} color={COLORS.gray400} />
                <Text style={styles.emptyText}>Nada na lista. Tudo em dia! 🎉</Text>
              </View>
            )}
          </>
        )}

        <View style={{ height: 90 }} />
      </ScrollView>
      
      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('Scanner')}
      >
        <MaterialCommunityIcons name="plus" size={28} color={COLORS.white} />
      </TouchableOpacity>
    </View>
  )
}

const SegmentBtn = ({
  label,
  active,
  onPress,
}: {
  label: string
  active: boolean
  onPress: () => void
}) => (
  <TouchableOpacity
    style={[styles.segBtn, active && styles.segBtnActive]}
    activeOpacity={0.8}
    onPress={onPress}
  >
    <Text style={[styles.segText, active && styles.segTextActive]}>{label}</Text>
  </TouchableOpacity>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray100,
  },
  segment: {
    flexDirection: 'row',
    marginHorizontal: 20,
    backgroundColor: COLORS.gray200,
    borderRadius: 14,
    padding: 4,
    marginBottom: 20,
  },
  segBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  segBtnActive: {
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  segText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.gray600,
  },
  segTextActive: {
    color: COLORS.gray800,
  },
  scroll: {
    paddingHorizontal: 20,
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingVertical: 18,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryDivider: {
    width: 1,
    backgroundColor: COLORS.gray200,
  },
  summaryValue: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.primary,
  },
  summaryLabel: {
    fontSize: 12,
    color: COLORS.gray600,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.gray800,
    marginBottom: 12,
  },
  stockCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 1,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconBoxSm: {
    width: 40,
    height: 40,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.gray800,
  },
  itemNameDone: {
    textDecorationLine: 'line-through',
    color: COLORS.gray400,
  },
  itemMeta: {
    fontSize: 12,
    color: COLORS.gray600,
    marginTop: 2,
  },
  qtyPill: {
    backgroundColor: COLORS.primary + '14',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  qtyPillText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  listInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.warning + '14',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  listInfoText: {
    flex: 1,
    fontSize: 12.5,
    color: COLORS.gray700,
    marginLeft: 8,
    lineHeight: 17,
  },
  shopCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: COLORS.gray300,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  reasonBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginTop: 4,
  },
  reasonText: {
    fontSize: 11,
    fontWeight: '700',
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
