import { ProductEntity } from '../../entities/Product'
import { ProductRepository } from '../../repositories/ProductRepository'

export class GetAllProducts {
  constructor(private productRepository: ProductRepository) {}

  async execute(): Promise<ProductEntity[]> {
    return this.productRepository.getAll()
  }
}
