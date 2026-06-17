
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import React from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

import { ScreenHeader } from '../../components/ScreenHeader'
import { useLocalProducts } from '../../database'
import { COLORS } from '../../theme/colors'
import { getExpiryInfo } from '../../utils/productStatus'

const SETTINGS = [
  { icon: 'bell-outline', label: 'Notificações' },
  { icon: 'shield-check-outline', label: 'Privacidade' },
  { icon: 'help-circle-outline', label: 'Ajuda' },
  { icon: 'information-outline', label: 'Sobre o app' },
]

export const ProfileScreen = ({ navigation }: any) => {
  const { products } = useLocalProducts()
  const mockUser = { name: 'Usuário', email: 'user@example.com' }

  const total = products.length
  const vencendo = products.filter(
    (p) => getExpiryInfo(p.expiryDate).status === 'proximo'
  ).length
  const vencidos = products.filter(
    (p) => getExpiryInfo(p.expiryDate).status === 'vencido'
  ).length

  return (
    <View style={styles.container}>
      
      <ScreenHeader title="Perfil" subtitle="Sua conta e preferências" />

      <ScrollView showsVerticalScrollIndicator={false}>
        
        <View style={styles.userCard}>
          <View style={styles.avatar}>
            <MaterialCommunityIcons name="account" size={40} color={COLORS.white} />
          </View>
          <View style={{ flex: 1, marginLeft: 16 }}>
            <Text style={styles.name}>{mockUser.name}</Text>
            <Text style={styles.email}>{mockUser.email}</Text>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <MaterialCommunityIcons name="pencil-outline" size={18} color={COLORS.secondary} />
          </TouchableOpacity>
        </View>
        
        <View style={styles.stats}>
          <Stat value={total} label="Produtos" color={COLORS.secondary} />
          <View style={styles.statDivider} />
          <Stat value={vencendo} label="Vencendo" color={COLORS.warning} />
          <View style={styles.statDivider} />
          <Stat value={vencidos} label="Vencidos" color={COLORS.danger} />
        </View>
        
        <Text style={styles.sectionTitle}>Configurações</Text>
        <View style={styles.settingsCard}>
          {SETTINGS.map((item, idx) => (
            <TouchableOpacity
              key={item.label}
              style={[styles.settingItem, idx < SETTINGS.length - 1 && styles.settingBorderBottom]}
              activeOpacity={0.7}
            >
              <View style={styles.settingIcon}>
                <MaterialCommunityIcons name={item.icon as any} size={20} color={COLORS.gray700} />
              </View>
              <Text style={styles.settingText}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={COLORS.gray400} />
            </TouchableOpacity>
          ))}
        </View>
        
        <TouchableOpacity
          style={styles.logoutBtn}
          activeOpacity={0.8}
          onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Login' }] })}
        >
          <MaterialCommunityIcons name="logout" size={20} color={COLORS.alert} />
          <Text style={styles.logoutText}>Sair da conta</Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  )
}

const Stat = ({ value, label, color }: { value: number; label: string; color: string }) => (
  <View style={styles.stat}>
    <Text style={[styles.statValue, { color }]}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray100,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.gray800,
  },
  email: {
    fontSize: 13,
    color: COLORS.gray600,
    marginTop: 2,
  },
  editBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.secondary + '14',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stats: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    borderRadius: 18,
    paddingVertical: 18,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: COLORS.gray200,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.gray600,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.gray800,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  settingsCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    borderRadius: 18,
    marginBottom: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 16,
  },
  settingBorderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray100,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.gray100,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  settingText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.gray800,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    backgroundColor: COLORS.alert + '12',
    borderRadius: 16,
    paddingVertical: 15,
  },
  logoutText: {
    color: COLORS.alert,
    fontSize: 15,
    fontWeight: '700',
    marginLeft: 8,
  },
})
