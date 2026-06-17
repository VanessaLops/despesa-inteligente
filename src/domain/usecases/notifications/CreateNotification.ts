import { NotificationEntity } from '../../entities/Notification'
import { NotificationRepository } from '../../repositories/NotificationRepository'

export interface CreateNotificationParams {
  type: string
  message: string
  read?: boolean
}

export class CreateNotification {
  constructor(private notificationRepository: NotificationRepository) {}

  async execute(params: CreateNotificationParams): Promise<NotificationEntity> {
    const notification = new NotificationEntity(
      '',
      params.type,
      params.message,
      params.read || false,
      new Date()
    )

    return this.notificationRepository.create(notification)
  }
}
