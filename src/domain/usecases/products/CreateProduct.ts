import { ProductEntity, ProductCategory, StorageLocation } from '../../entities/Product'
import { ProductRepository } from '../../repositories/ProductRepository'

export interface CreateProductParams {
  name: string
  category: ProductCategory
  quantity: number
  unit: string
  location: StorageLocation
  expiryDate: string
  price?: number
  barcode?: string
  imageUrl?: string
}

export class CreateProduct {
  constructor(private productRepository: ProductRepository) {}

  async execute(params: CreateProductParams): Promise<ProductEntity> {
    const product = new ProductEntity(
      '',
      params.name,
      params.category,
      params.quantity,
      params.unit,
      params.location,
      params.expiryDate,
      new Date(),
      new Date(),
      params.price,
      params.barcode,
      params.imageUrl
    )

    return this.productRepository.create(product)
  }
}
