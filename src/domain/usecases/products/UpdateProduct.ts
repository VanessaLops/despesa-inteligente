import { ProductEntity } from '../../entities/Product'
import { ProductRepository } from '../../repositories/ProductRepository'

export interface UpdateProductParams {
  id: string
  name?: string
  quantity?: number
  expiryDate?: string
  price?: number
}

export class UpdateProduct {
  constructor(private productRepository: ProductRepository) {}

  async execute(params: UpdateProductParams): Promise<ProductEntity> {
    return this.productRepository.update(params.id, params)
  }
}
