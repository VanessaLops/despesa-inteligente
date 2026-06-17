import { ShoppingItemEntity } from '../../domain/entities/ShoppingItem'
import { ShoppingRepository } from '../../domain/repositories/ShoppingRepository'
import { ShoppingLocalDataSource } from '../datasources/local/ShoppingLocalDataSource'
import { ShoppingMapper } from '../mappers/ShoppingMapper'

export class ShoppingRepositoryImpl implements ShoppingRepository {
  constructor(
    private localDataSource: ShoppingLocalDataSource,
    private mapper: ShoppingMapper
  ) {}

  async getAll(): Promise<ShoppingItemEntity[]> {
    const models = await this.localDataSource.getAll()
    return models.map((m) => this.mapper.toDomain(m))
  }

  async getPending(): Promise<ShoppingItemEntity[]> {
    const models = await this.localDataSource.getPending()
    return models.map((m) => this.mapper.toDomain(m))
  }

  async getBought(): Promise<ShoppingItemEntity[]> {
    const models = await this.localDataSource.getBought()
    return models.map((m) => this.mapper.toDomain(m))
  }

  async create(item: Omit<ShoppingItemEntity, 'id' | 'createdAt'>): Promise<ShoppingItemEntity> {
    const model = await this.localDataSource.create(this.mapper.toModel(item) as any)
    return this.mapper.toDomain(model)
  }

  async add(item: Omit<ShoppingItemEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<ShoppingItemEntity> {
    const model = await this.localDataSource.create(this.mapper.toModel(item) as any)
    return this.mapper.toDomain(model)
  }

  async toggleBought(id: string): Promise<ShoppingItemEntity> {
    const model = await this.localDataSource.toggleBought(id)
    return this.mapper.toDomain(model)
  }

  async delete(id: string): Promise<void> {
    return this.localDataSource.delete(id)
  }

  async remove(id: string): Promise<void> {
    return this.localDataSource.delete(id)
  }

  async clearBought(): Promise<void> {
    return this.localDataSource.clearBought()
  }
}
