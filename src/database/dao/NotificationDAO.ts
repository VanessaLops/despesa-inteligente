import { Q } from '@nozbe/watermelondb'
import { db, Notification } from '../index'

export class NotificationDAO {
  static async getAll(): Promise<Notification[]> {
    return db.get('notifications').query().fetch()
  }

  static async getUnread(): Promise<Notification[]> {
    return db.get('notifications').query(Q.where('read', false)).fetch()
  }

  static async getUnreadCount(): Promise<number> {
    const unread = await this.getUnread()
    return unread.length
  }

  static async create(data: Partial<Notification>): Promise<Notification> {
    return db.write(async () => {
      return db.get('notifications').create((notif) => {
        notif.type = data.type || 'info'
        notif.message = data.message || ''
        notif.read = data.read || false
      })
    })
  }

  static async markAsRead(id: string): Promise<Notification> {
    return db.write(async () => {
      const notif = await db.get('notifications').find(id)
      await notif.update((n) => {
        n.read = true
      })
      return notif
    })
  }

  static async delete(id: string): Promise<void> {
    return db.write(async () => {
      const notif = await db.get('notifications').find(id)
      await notif.destroyPermanently()
    })
  }

  static async deleteAll(): Promise<void> {
    return db.write(async () => {
      const notifs = await this.getAll()
      for (const notif of notifs) {
        await notif.destroyPermanently()
      }
    })
  }
}
