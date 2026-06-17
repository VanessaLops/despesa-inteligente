import { ShoppingItemEntity } from '../entities/ShoppingItem'

export interface ShoppingRepository {
  getAll(): Promise<ShoppingItemEntity[]>
  getPending(): Promise<ShoppingItemEntity[]>
  getBought(): Promise<ShoppingItemEntity[]>
  create(item: Omit<ShoppingItemEntity, 'id' | 'createdAt'>): Promise<ShoppingItemEntity>
  toggleBought(id: string): Promise<ShoppingItemEntity>
  delete(id: string): Promise<void>
  clearBought(): Promise<void>
}
