import { useLiveQuery } from '@nozbe/watermelondb/react'
import { useState } from 'react'
import { NotificationDAO } from '../dao/NotificationDAO'
import { serviceLocator } from '../../main'

export function useLocalNotifications() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const notifications = useLiveQuery(() => NotificationDAO.getAll()) || []
  const unread = useLiveQuery(() => NotificationDAO.getUnread()) || []

  const create = async (data: any) => {
    try {
      setLoading(true)
      const useCase = serviceLocator.getCreateNotificationUseCase()
      const notif = await useCase.execute(data)
      setError(null)
      return notif
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao criar notificação'
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }

  const markAsRead = async (id: string) => {
    try {
      setLoading(true)
      const useCase = serviceLocator.getMarkAsReadUseCase()
      await useCase.execute(id)
      setError(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao marcar notificação'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  const remove = async (id: string) => {
    try {
      setLoading(true)
      await NotificationDAO.delete(id)
      setError(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao deletar notificação'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return {
    notifications,
    unread,
    unreadCount: unread.length,
    loading,
    error,
    create,
    markAsRead,
    remove,
  }
}
