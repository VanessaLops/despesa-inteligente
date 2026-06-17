import { NotificationDAO } from '../../../database/dao/NotificationDAO'

export interface NotificationModel {
  id: string
  type: string
  message: string
  read: boolean
  createdAt: number
  updatedAt: number
}

export interface NotificationLocalDataSource {
  getAll(): Promise<NotificationModel[]>
  getUnread(): Promise<NotificationModel[]>
  create(notification: Omit<NotificationModel, 'id' | 'createdAt' | 'updatedAt'>): Promise<NotificationModel>
  markAsRead(id: string): Promise<NotificationModel>
  delete(id: string): Promise<void>
}

export class NotificationLocalDataSourceImpl implements NotificationLocalDataSource {
  async getAll(): Promise<NotificationModel[]> {
    const notifications = await NotificationDAO.getAll()
    return notifications.map((n) => this.toModel(n))
  }

  async getUnread(): Promise<NotificationModel[]> {
    const notifications = await NotificationDAO.getUnread()
    return notifications.map((n) => this.toModel(n))
  }

  async create(notification: Omit<NotificationModel, 'id' | 'createdAt' | 'updatedAt'>): Promise<NotificationModel> {
    const created = await NotificationDAO.create(notification as any)
    return this.toModel(created)
  }

  async markAsRead(id: string): Promise<NotificationModel> {
    const updated = await NotificationDAO.markAsRead(id)
    return this.toModel(updated)
  }

  async delete(id: string): Promise<void> {
    return NotificationDAO.delete(id)
  }

  private toModel(notification: any): NotificationModel {
    return {
      id: notification.id,
      type: notification.type,
      message: notification.message,
      read: notification.read,
      createdAt: new Date(notification.createdAt).getTime(),
      updatedAt: new Date(notification.updatedAt).getTime(),
    }
  }
}
