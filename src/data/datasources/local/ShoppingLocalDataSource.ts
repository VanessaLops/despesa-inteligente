import { ShoppingDAO } from '../../../database/dao/ShoppingDAO'

export interface ShoppingItemModel {
  id: string
  name: string
  category: 'frutas' | 'verduras' | 'laticínios' | 'carnes' | 'congelados' | 'seco' | 'bebidas' | 'outro'
  quantity?: number
  unit?: string
  reason: 'acabou' | 'vencido' | 'vencendo' | 'manual'
  bought: boolean
  createdAt: number
  updatedAt: number
}

export interface ShoppingLocalDataSource {
  getAll(): Promise<ShoppingItemModel[]>
  getPending(): Promise<ShoppingItemModel[]>
  getBought(): Promise<ShoppingItemModel[]>
  create(item: Omit<ShoppingItemModel, 'id' | 'createdAt' | 'updatedAt'>): Promise<ShoppingItemModel>
  toggleBought(id: string): Promise<ShoppingItemModel>
  delete(id: string): Promise<void>
  clearBought(): Promise<void>
}

export class ShoppingLocalDataSourceImpl implements ShoppingLocalDataSource {
  async getAll(): Promise<ShoppingItemModel[]> {
    const items = await ShoppingDAO.getAll()
    return items.map((item) => this.toModel(item))
  }

  async getPending(): Promise<ShoppingItemModel[]> {
    const items = await ShoppingDAO.getPending()
    return items.map((item) => this.toModel(item))
  }

  async getBought(): Promise<ShoppingItemModel[]> {
    const items = await ShoppingDAO.getBought()
    return items.map((item) => this.toModel(item))
  }

  async create(item: Omit<ShoppingItemModel, 'id' | 'createdAt' | 'updatedAt'>): Promise<ShoppingItemModel> {
    const created = await ShoppingDAO.create(item as any)
    return this.toModel(created)
  }

  async toggleBought(id: string): Promise<ShoppingItemModel> {
    const updated = await ShoppingDAO.toggleBought(id)
    return this.toModel(updated)
  }

  async delete(id: string): Promise<void> {
    return ShoppingDAO.delete(id)
  }

  async clearBought(): Promise<void> {
    return ShoppingDAO.clearBought()
  }

  private toModel(item: any): ShoppingItemModel {
    return {
      id: item.id,
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      unit: item.unit,
      reason: item.reason,
      bought: item.bought,
      createdAt: new Date(item.createdAt).getTime(),
      updatedAt: new Date(item.updatedAt).getTime(),
    }
  }
}
