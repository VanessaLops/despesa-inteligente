import { ProductEntity, StorageLocation } from '../entities/Product'

export interface ProductRepository {
  getAll(): Promise<ProductEntity[]>
  getById(id: string): Promise<ProductEntity | null>
  getByLocation(location: StorageLocation): Promise<ProductEntity[]>
  getByCategory(category: string): Promise<ProductEntity[]>
  create(product: Omit<ProductEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<ProductEntity>
  update(id: string, product: Partial<ProductEntity>): Promise<ProductEntity>
  delete(id: string): Promise<void>
  search(query: string): Promise<ProductEntity[]>
}
