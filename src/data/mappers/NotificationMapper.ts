import { NotificationEntity } from '../../domain/entities/Notification'
import { NotificationModel } from '../datasources/local/NotificationLocalDataSource'

export class NotificationMapper {
  toDomain(model: NotificationModel): NotificationEntity {
    return new NotificationEntity(
      model.id,
      model.type,
      model.message,
      model.read,
      new Date(model.createdAt),
      new Date(model.updatedAt)
    )
  }

  toModel(entity: Omit<NotificationEntity, 'id' | 'createdAt' | 'updatedAt'> | Partial<NotificationEntity>): Partial<NotificationModel> {
    return {
      type: entity.type,
      message: entity.message,
      read: entity.read ?? false,
    }
  }
}
