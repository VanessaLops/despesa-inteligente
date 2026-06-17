import { NotificationEntity } from '../entities/Notification'

export interface NotificationRepository {
  getAll(): Promise<NotificationEntity[]>
  getUnread(): Promise<NotificationEntity[]>
  getUnreadCount(): Promise<number>
  create(notification: Omit<NotificationEntity, 'id' | 'createdAt'>): Promise<NotificationEntity>
  markAsRead(id: string): Promise<NotificationEntity>
  delete(id: string): Promise<void>
}
