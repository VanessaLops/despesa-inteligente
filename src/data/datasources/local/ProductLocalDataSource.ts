import { ProductDAO } from '../../../database/dao/ProductDAO'
import { StorageLocation } from '../../../domain/entities/Product'

export interface ProductModel {
  id: string
  name: string
  category: string
  quantity: number
  unit: string
  location: string
  expiryDate: string
  price?: number
  barcode?: string
  imageUrl?: string
  createdAt: number
  updatedAt: number
}

export interface ProductLocalDataSource {
  getAll(): Promise<ProductModel[]>
  getById(id: string): Promise<ProductModel | null>
  getByLocation(location: StorageLocation): Promise<ProductModel[]>
  getByCategory(category: string): Promise<ProductModel[]>
  create(product: Omit<ProductModel, 'id' | 'createdAt' | 'updatedAt'>): Promise<ProductModel>
  update(id: string, product: Partial<ProductModel>): Promise<ProductModel>
  delete(id: string): Promise<void>
  search(query: string): Promise<ProductModel[]>
}

export class ProductLocalDataSourceImpl implements ProductLocalDataSource {
  async getAll(): Promise<ProductModel[]> {
    const products = await ProductDAO.getAll()
    return products.map((p) => this.toModel(p))
  }

  async getById(id: string): Promise<ProductModel | null> {
    const product = await ProductDAO.getById(id)
    return product ? this.toModel(product) : null
  }

  async getByLocation(location: StorageLocation): Promise<ProductModel[]> {
    const products = await ProductDAO.getByLocation(location)
    return products.map((p) => this.toModel(p))
  }

  async getByCategory(category: string): Promise<ProductModel[]> {
    const products = await ProductDAO.getByCategory(category)
    return products.map((p) => this.toModel(p))
  }

  async create(product: Omit<ProductModel, 'id' | 'createdAt' | 'updatedAt'>): Promise<ProductModel> {
    const created = await ProductDAO.create(product as any)
    return this.toModel(created)
  }

  async update(id: string, product: Partial<ProductModel>): Promise<ProductModel> {
    const updated = await ProductDAO.update(id, product as any)
    return this.toModel(updated)
  }

  async delete(id: string): Promise<void> {
    return ProductDAO.delete(id)
  }

  async search(query: string): Promise<ProductModel[]> {
    const products = await ProductDAO.search(query)
    return products.map((p) => this.toModel(p))
  }

  private toModel(product: any): ProductModel {
    return {
      id: product.id,
      name: product.name,
      category: product.category,
      quantity: product.quantity,
      unit: product.unit,
      location: product.location,
      expiryDate: product.expiryDate,
      price: product.price,
      barcode: product.barcode,
      imageUrl: product.imageUrl,
      createdAt: new Date(product.createdAt).getTime(),
      updatedAt: new Date(product.updatedAt).getTime(),
    }
  }
}
