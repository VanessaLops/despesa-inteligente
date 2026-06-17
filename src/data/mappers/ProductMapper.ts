import { ProductEntity } from '../../domain/entities/Product'
import { ProductModel } from '../datasources/local/ProductLocalDataSource'

export class ProductMapper {
  toDomain(model: ProductModel): ProductEntity {
    return new ProductEntity(
      model.id,
      model.name,
      model.category as any,
      model.quantity,
      model.unit,
      model.location as any,
      model.expiryDate,
      new Date(model.createdAt),
      new Date(model.updatedAt),
      model.price,
      model.barcode,
      model.imageUrl
    )
  }

  toModel(entity: Omit<ProductEntity, 'id' | 'createdAt' | 'updatedAt'> | Partial<ProductEntity>): Partial<ProductModel> {
    return {
      name: entity.name,
      category: entity.category,
      quantity: entity.quantity,
      unit: entity.unit,
      location: entity.location,
      expiryDate: entity.expiryDate,
      price: entity.price,
      barcode: entity.barcode,
      imageUrl: entity.imageUrl,
    }
  }
}
