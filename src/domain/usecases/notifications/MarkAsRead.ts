import { NotificationEntity } from '../../entities/Notification'
import { NotificationRepository } from '../../repositories/NotificationRepository'

export class MarkAsRead {
  constructor(private notificationRepository: NotificationRepository) {}

  async execute(id: string): Promise<NotificationEntity> {
    return this.notificationRepository.markAsRead(id)
  }
}
