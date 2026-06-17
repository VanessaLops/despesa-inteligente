import { NotificationEntity } from '../../domain/entities/Notification'
import { NotificationRepository } from '../../domain/repositories/NotificationRepository'
import { NotificationLocalDataSource } from '../datasources/local/NotificationLocalDataSource'
import { NotificationMapper } from '../mappers/NotificationMapper'

export class NotificationRepositoryImpl implements NotificationRepository {
  constructor(
    private localDataSource: NotificationLocalDataSource,
    private mapper: NotificationMapper
  ) {}

  async getAll(): Promise<NotificationEntity[]> {
    const models = await this.localDataSource.getAll()
    return models.map((m) => this.mapper.toDomain(m))
  }

  async getUnread(): Promise<NotificationEntity[]> {
    const models = await this.localDataSource.getUnread()
    return models.map((m) => this.mapper.toDomain(m))
  }

  async getUnreadCount(): Promise<number> {
    const unread = await this.localDataSource.getUnread()
    return unread.length
  }

  async create(notification: Omit<NotificationEntity, 'id' | 'createdAt'>): Promise<NotificationEntity> {
    const model = await this.localDataSource.create(this.mapper.toModel(notification) as any)
    return this.mapper.toDomain(model)
  }

  async markAsRead(id: string): Promise<NotificationEntity> {
    const model = await this.localDataSource.markAsRead(id)
    return this.mapper.toDomain(model)
  }

  async delete(id: string): Promise<void> {
    return this.localDataSource.delete(id)
  }
}
