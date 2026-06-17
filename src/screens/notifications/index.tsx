
import { MaterialCommunityIcons } from '@expo/vector-icons'
import React from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

import { ScreenHeader } from '../../components/ScreenHeader'
import { useLocalNotifications } from '../../database'
import { COLORS } from '../../theme/colors'

const typeMeta = (type: string) => {
  switch (type) {
    case 'vencimento':
      return { icon: 'calendar-alert', color: COLORS.warning }
    case 'acabou':
      return { icon: 'cart-off', color: COLORS.alert }
    default:
      return { icon: 'bell-ring-outline', color: COLORS.secondary }
  }
}

export const NotificationsScreen = ({ navigation }: any) => {
  const { notifications: notifs, remove: removeNotif } = useLocalNotifications()

  return (
    <View style={styles.container}>
      
      <ScreenHeader
        title="Notificações"
        subtitle="Fique de olho nos vencimentos"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      >
        {notifs.length > 0 ? (
          notifs.map((notif) => {
            const meta = typeMeta(notif.type)
            return (
              <View key={notif.id} style={styles.card}>
                
                <View style={[styles.iconBox, { backgroundColor: meta.color + '1A' }]}>
                  <MaterialCommunityIcons name={meta.icon as any} size={22} color={meta.color} />
                </View>

                <View style={styles.content}>
                  <Text style={styles.message}>{notif.message}</Text>
                  <Text style={styles.time}>
                    {new Date(notif.createdAt).toLocaleTimeString('pt-BR', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Text>
                </View>
                
                {!notif.read && <View style={styles.unreadDot} />}

                <TouchableOpacity onPress={() => removeNotif(notif.id)} style={styles.closeBtn}>
                  <Ionicons name="close" size={18} color={COLORS.gray400} />
                </TouchableOpacity>
              </View>
            )
          })
        ) : (
          <View style={styles.empty}>
            <MaterialCommunityIcons name="bell-check-outline" size={52} color={COLORS.gray400} />
            <Text style={styles.emptyText}>Tudo em dia! Sem notificações</Text>
          </View>
        )}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray100,
  },
  list: {
    paddingHorizontal: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 1,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  message: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.gray800,
    lineHeight: 19,
  },
  time: {
    fontSize: 12,
    color: COLORS.gray500,
    marginTop: 4,
  },
  unreadDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.secondary,
    marginHorizontal: 8,
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 70,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.gray500,
    marginTop: 12,
  },
})
