import { ProductEntity, StorageLocation } from '../../domain/entities/Product'
import { ProductRepository } from '../../domain/repositories/ProductRepository'
import { ProductLocalDataSource } from '../datasources/local/ProductLocalDataSource'
import { ProductMapper } from '../mappers/ProductMapper'

export class ProductRepositoryImpl implements ProductRepository {
  constructor(
    private localDataSource: ProductLocalDataSource,
    private mapper: ProductMapper
  ) {}

  async getAll(): Promise<ProductEntity[]> {
    const models = await this.localDataSource.getAll()
    return models.map((m) => this.mapper.toDomain(m))
  }

  async getById(id: string): Promise<ProductEntity | null> {
    const model = await this.localDataSource.getById(id)
    return model ? this.mapper.toDomain(model) : null
  }

  async getByLocation(location: StorageLocation): Promise<ProductEntity[]> {
    const models = await this.localDataSource.getByLocation(location)
    return models.map((m) => this.mapper.toDomain(m))
  }

  async getByCategory(category: string): Promise<ProductEntity[]> {
    const models = await this.localDataSource.getByCategory(category)
    return models.map((m) => this.mapper.toDomain(m))
  }

  async create(product: Omit<ProductEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<ProductEntity> {
    const model = await this.localDataSource.create(this.mapper.toModel(product) as any)
    return this.mapper.toDomain(model)
  }

  async update(id: string, product: Partial<ProductEntity>): Promise<ProductEntity> {
    const model = await this.localDataSource.update(id, this.mapper.toModel(product as any))
    return this.mapper.toDomain(model)
  }

  async delete(id: string): Promise<void> {
    return this.localDataSource.delete(id)
  }

  async search(query: string): Promise<ProductEntity[]> {
    const models = await this.localDataSource.search(query)
    return models.map((m) => this.mapper.toDomain(m))
  }
}
