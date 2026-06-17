import { useMutation, useQuery } from '@apollo/client'
import { DELETE_NOTIFICATION, MARK_NOTIFICATION_AS_READ } from '../mutations/notifications'
import { GET_NOTIFICATIONS, GET_UNREAD_NOTIFICATIONS } from '../queries/notifications'

export function useNotifications() {
  const { data, loading, error, refetch } = useQuery(GET_NOTIFICATIONS)
  const [markAsReadMutation] = useMutation(MARK_NOTIFICATION_AS_READ)
  const [deleteMutation] = useMutation(DELETE_NOTIFICATION)

  const markAsRead = async (id: string) => {
    const result = await markAsReadMutation({ variables: { id } })
    refetch()
    return result.data?.notification_markAsRead
  }

  const remove = async (id: string) => {
    await deleteMutation({ variables: { id } })
    refetch()
  }

  return {
    notifications: data?.notifications || [],
    loading,
    error,
    markAsRead,
    remove,
    refetch,
  }
}

export function useUnreadNotifications() {
  const { data, loading, error } = useQuery(GET_UNREAD_NOTIFICATIONS)

  return {
    unread: data?.unreadNotifications || [],
    loading,
    error,
    count: data?.unreadNotifications?.length || 0,
  }
}
