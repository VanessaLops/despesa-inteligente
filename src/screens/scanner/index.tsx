
import { MaterialCommunityIcons } from '@expo/vector-icons'
import React, { useState } from 'react'
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'

import { ProductDAO } from '../../database'
import { COLORS } from '../../theme/colors'
import { ImportedItem, ProductCategory } from '../../types'
import { getCategoryMeta } from '../../utils/categoryMeta'

type Mode = 'menu' | 'scanning' | 'review'
type Source = 'nota' | 'barcode' | 'manual'

const mockNotaFiscal = {
  items: [
    { name: 'Leite Integral', quantity: 2, unit: 'L', category: 'laticínios' as ProductCategory, price: 4.5 },
    { name: 'Pão Francês', quantity: 1, unit: 'un', category: 'outro' as ProductCategory, price: 2.0 },
    { name: 'Queijo Meia Cura', quantity: 0.5, unit: 'kg', category: 'laticínios' as ProductCategory, price: 18.0 },
  ],
}

export const ScannerScreen = ({ navigation }: any) => {
  const [mode, setMode] = useState<Mode>('menu')
  const [source, setSource] = useState<Source>('nota')
  const [items, setItems] = useState<ImportedItem[]>([])

  const scanNotaFiscal = () => {
    setSource('nota')
    setMode('scanning')
    setTimeout(() => {
      setItems(mockNotaFiscal.items.map((i, idx) => ({ ...i, id: `item-${idx}` })))
      setMode('review')
    }, 1400)
  }

  const scanBarcode = () => {
    setSource('barcode')
    const novo: ImportedItem = {
      id: `bc-${Date.now()}`,
      name: 'Produto escaneado',
      quantity: 1,
      unit: 'un',
      category: 'outro',
    }
    setItems((prev) => [...prev, novo])
    setMode('review')
  }

  const addManual = () => {
    setSource('manual')
    setItems([blankItem()])
    setMode('review')
  }

  const addBlankRow = () => setItems((prev) => [...prev, blankItem()])

  const updateItem = (id: string, patch: Partial<ImportedItem>) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)))

  const removeItem = (id: string) =>
    setItems((prev) => prev.filter((i) => i.id !== id))

  const save = async () => {
    const validos = items.filter((i) => i.name.trim())
    if (validos.length === 0) {
      Alert.alert('Aviso', 'Adicione pelo menos um item')
      return
    }

    setSaving(true)
    try {
      for (const item of validos) {
        await ProductDAO.create({
          name: item.name,
          category: item.category || 'outro',
          quantity: item.quantity || 1,
          unit: item.unit || 'un',
          location: 'despensa',
          expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          price: item.price,
        })
      }

      Alert.alert(
        'Compras adicionadas! 🎉',
        `${validos.length} ${validos.length === 1 ? 'item foi adicionado' : 'itens foram adicionados'} à sua despensa.`,
        [{ text: 'Ok', onPress: () => navigation.goBack() }]
      )
    } catch (error) {
      Alert.alert('Erro', 'Falha ao adicionar compras')
    } finally {
      setSaving(false)
    }
  }

  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => (mode === 'review' ? setMode('menu') : navigation.goBack())}
          style={styles.backBtn}
        >
          <MaterialCommunityIcons name="chevron-left" size={26} color={COLORS.gray800} />
        </TouchableOpacity>
        <Text style={styles.title}>Adicionar compras</Text>
        <View style={{ width: 40 }} />
      </View>
      
      {mode === 'menu' && (
        <ScrollView contentContainerStyle={styles.menu} showsVerticalScrollIndicator={false}>
          <Text style={styles.lead}>
            Como você quer cadastrar suas compras?
          </Text>
          
          <TouchableOpacity style={styles.heroCard} activeOpacity={0.9} onPress={scanNotaFiscal}>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>MAIS RÁPIDO</Text>
            </View>
            <MaterialCommunityIcons name="qrcode-scan" size={44} color={COLORS.white} />
            <Text style={styles.heroTitle}>Escanear nota fiscal</Text>
            <Text style={styles.heroSubtitle}>
              Leia o QR Code do cupom e importe toda a compra de uma vez
            </Text>
          </TouchableOpacity>
          
          <MethodRow
            icon="barcode-scan"
            color={COLORS.secondary}
            title="Código de barras"
            subtitle="Adicione um produto por vez"
            onPress={scanBarcode}
          />
          <MethodRow
            icon="pencil-plus-outline"
            color={COLORS.gray600}
            title="Adicionar manual"
            subtitle="Digite os itens você mesmo"
            onPress={addManual}
          />
        </ScrollView>
      )}
      
      {mode === 'scanning' && (
        <View style={styles.scanning}>
          <View style={styles.scanCircle}>
            <MaterialCommunityIcons name="qrcode-scan" size={56} color={COLORS.primary} />
          </View>
          <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 24 }} />
          <Text style={styles.scanningText}>Lendo cupom fiscal...</Text>
          <Text style={styles.scanningSub}>Importando os itens da sua compra</Text>
        </View>
      )}
      
      {mode === 'review' && (
        <>
          <ScrollView contentContainerStyle={styles.reviewList} showsVerticalScrollIndicator={false}>
            
            {source === 'nota' && (
              <View style={styles.storeBanner}>
                <MaterialCommunityIcons name="store-outline" size={20} color={COLORS.primary} />
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={styles.storeName}>{mockNotaFiscal.store}</Text>
                  <Text style={styles.storeMeta}>
                    {items.length} itens · Confira antes de salvar
                  </Text>
                </View>
              </View>
            )}

            {items.map((item) => {
              const cat = getCategoryMeta(item.category)
              return (
                <View key={item.id} style={styles.row}>
                  <View style={[styles.rowIcon, { backgroundColor: cat.color + '1A' }]}>
                    <MaterialCommunityIcons name={cat.icon as any} size={22} color={cat.color} />
                  </View>

                  <View style={styles.rowInfo}>
                    <TextInput
                      style={styles.nameInput}
                      value={item.name}
                      placeholder="Nome do produto"
                      placeholderTextColor={COLORS.gray400}
                      onChangeText={(t) => updateItem(item.id, { name: t })}
                    />
                    
                    <View style={styles.qtyRow}>
                      <TouchableOpacity
                        style={styles.stepBtn}
                        onPress={() =>
                          updateItem(item.id, {
                            quantity: Math.max(0, +(item.quantity - 1).toFixed(2)),
                          })
                        }
                      >
                        <MaterialCommunityIcons name="minus" size={16} color={COLORS.gray700} />
                      </TouchableOpacity>
                      <Text style={styles.qtyValue}>{item.quantity}</Text>
                      <TouchableOpacity
                        style={styles.stepBtn}
                        onPress={() =>
                          updateItem(item.id, { quantity: +(item.quantity + 1).toFixed(2) })
                        }
                      >
                        <MaterialCommunityIcons name="plus" size={16} color={COLORS.gray700} />
                      </TouchableOpacity>
                      <Text style={styles.unitText}>{item.unit}</Text>
                    </View>
                  </View>

                  <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.removeBtn}>
                    <MaterialCommunityIcons name="close" size={18} color={COLORS.gray400} />
                  </TouchableOpacity>
                </View>
              )
            })}
            
            <TouchableOpacity style={styles.addRow} onPress={addBlankRow}>
              <MaterialCommunityIcons name="plus-circle-outline" size={20} color={COLORS.primary} />
              <Text style={styles.addRowText}>Adicionar item</Text>
            </TouchableOpacity>

            {items.length === 0 && (
              <Text style={styles.emptyReview}>Nenhum item. Toque em "Adicionar item".</Text>
            )}
          </ScrollView>
          
          {items.length > 0 && (
            <View style={styles.footer}>
              <TouchableOpacity style={styles.saveBtn} activeOpacity={0.85} onPress={save}>
                <MaterialCommunityIcons name="check" size={20} color={COLORS.white} />
                <Text style={styles.saveBtnText}>
                  Salvar {items.length} {items.length === 1 ? 'item' : 'itens'} na despensa
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </>
      )}
    </View>
  )
}

const blankItem = (): ImportedItem => ({
  id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  name: '',
  quantity: 1,
  unit: 'un',
  category: 'outro' as ProductCategory,
})

const MethodRow = ({
  icon,
  color,
  title,
  subtitle,
  onPress,
}: {
  icon: string
  color: string
  title: string
  subtitle: string
  onPress: () => void
}) => (
  <TouchableOpacity style={styles.methodRow} activeOpacity={0.8} onPress={onPress}>
    <View style={[styles.methodIcon, { backgroundColor: color + '1A' }]}>
      <MaterialCommunityIcons name={icon as any} size={24} color={color} />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.methodTitle}>{title}</Text>
      <Text style={styles.methodSubtitle}>{subtitle}</Text>
    </View>
    <MaterialCommunityIcons name="chevron-right" size={22} color={COLORS.gray400} />
  </TouchableOpacity>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.gray800,
  },
  menu: {
    padding: 20,
  },
  lead: {
    fontSize: 15,
    color: COLORS.gray600,
    marginBottom: 20,
  },
  heroCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 22,
    padding: 24,
    marginBottom: 16,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 6,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 14,
  },
  heroBadgeText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  heroTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '800',
    marginTop: 10,
  },
  heroSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    marginTop: 6,
    lineHeight: 20,
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  methodIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  methodTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.gray800,
  },
  methodSubtitle: {
    fontSize: 13,
    color: COLORS.gray600,
    marginTop: 2,
  },
  scanning: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
  },
  scanCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primary + '1A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanningText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.gray800,
    marginTop: 24,
  },
  scanningSub: {
    fontSize: 14,
    color: COLORS.gray500,
    marginTop: 6,
  },
  reviewList: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  storeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary + '14',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  storeName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.gray800,
  },
  storeMeta: {
    fontSize: 12,
    color: COLORS.gray600,
    marginTop: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  rowIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rowInfo: {
    flex: 1,
  },
  nameInput: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.gray800,
    paddingVertical: 2,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  stepBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: COLORS.gray100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyValue: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.gray800,
    minWidth: 44,
    textAlign: 'center',
  },
  unitText: {
    fontSize: 13,
    color: COLORS.gray500,
    marginLeft: 8,
    fontWeight: '600',
  },
  removeBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 6,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderStyle: 'dashed',
    marginTop: 4,
  },
  addRowText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 14,
    marginLeft: 8,
  },
  emptyReview: {
    textAlign: 'center',
    color: COLORS.gray500,
    marginTop: 20,
  },
  footer: {
    padding: 16,
    backgroundColor: COLORS.gray100,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray200,
  },
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    paddingVertical: 16,
  },
  saveBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
})
