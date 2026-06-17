import { ShoppingItemEntity } from '../../domain/entities/ShoppingItem'
import { ShoppingItemModel } from '../datasources/local/ShoppingLocalDataSource'

export class ShoppingMapper {
  toDomain(model: ShoppingItemModel): ShoppingItemEntity {
    return new ShoppingItemEntity(
      model.id,
      model.name,
      model.category,
      model.reason,
      model.bought,
      new Date(model.createdAt),
      new Date(model.updatedAt),
      model.quantity,
      model.unit
    )
  }

  toModel(entity: Omit<ShoppingItemEntity, 'id' | 'createdAt' | 'updatedAt'> | Partial<ShoppingItemEntity>): Partial<ShoppingItemModel> {
    return {
      name: entity.name,
      category: entity.category,
      quantity: entity.quantity,
      unit: entity.unit,
      reason: entity.reason,
      bought: entity.bought,
    }
  }
}
