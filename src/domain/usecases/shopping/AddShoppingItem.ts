import { ShoppingItemEntity, SubscriptionReason } from '../../entities/ShoppingItem'
import { ProductCategory } from '../../entities/Product'
import { ShoppingRepository } from '../../repositories/ShoppingRepository'

export interface AddShoppingItemParams {
  name: string
  category: ProductCategory
  reason: SubscriptionReason
  quantity?: number
  unit?: string
}

export class AddShoppingItem {
  constructor(private shoppingRepository: ShoppingRepository) {}

  async execute(params: AddShoppingItemParams): Promise<ShoppingItemEntity> {
    const item = new ShoppingItemEntity(
      '',
      params.name,
      params.category,
      params.reason,
      false,
      new Date(),
      params.quantity,
      params.unit
    )

    return this.shoppingRepository.create(item)
  }
}
