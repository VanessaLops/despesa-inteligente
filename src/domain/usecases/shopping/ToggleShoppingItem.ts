import { ShoppingItemEntity } from '../../entities/ShoppingItem'
import { ShoppingRepository } from '../../repositories/ShoppingRepository'

export class ToggleShoppingItem {
  constructor(private shoppingRepository: ShoppingRepository) {}

  async execute(id: string): Promise<ShoppingItemEntity> {
    return this.shoppingRepository.toggleBought(id)
  }
}
