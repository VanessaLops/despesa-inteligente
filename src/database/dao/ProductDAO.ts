import { Q } from '@nozbe/watermelondb'
import { db, Product } from '../index'

export class ProductDAO {
  static async getAll(): Promise<Product[]> {
    return db.get('products').query().fetch()
  }

  static async getById(id: string): Promise<Product | null> {
    try {
      return await db.get('products').find(id)
    } catch {
      return null
    }
  }

  static async getByLocation(location: string): Promise<Product[]> {
    return db.get('products').query(Q.where('location', location)).fetch()
  }

  static async getByCategory(category: string): Promise<Product[]> {
    return db.get('products').query(Q.where('category', category)).fetch()
  }

  static async create(data: Partial<Product>): Promise<Product> {
    return db.write(async () => {
      return db.get('products').create((product) => {
        product.name = data.name || ''
        product.category = data.category || ''
        product.quantity = data.quantity || 0
        product.unit = data.unit || ''
        product.location = data.location || ''
        product.expiryDate = data.expiryDate || ''
        product.price = data.price
        product.barcode = data.barcode
        product.imageUrl = data.imageUrl
      })
    })
  }

  static async update(id: string, data: Partial<Product>): Promise<Product> {
    return db.write(async () => {
      const product = await db.get('products').find(id)
      await product.update((p) => {
        if (data.name) p.name = data.name
        if (data.quantity !== undefined) p.quantity = data.quantity
        if (data.expiryDate) p.expiryDate = data.expiryDate
        if (data.price !== undefined) p.price = data.price
        if (data.location) p.location = data.location
      })
      return product
    })
  }

  static async delete(id: string): Promise<void> {
    return db.write(async () => {
      const product = await db.get('products').find(id)
      await product.destroyPermanently()
    })
  }

  static async search(query: string): Promise<Product[]> {
    const allProducts = await this.getAll()
    return allProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
    )
  }

  static async deleteAll(): Promise<void> {
    return db.write(async () => {
      const products = await this.getAll()
      for (const product of products) {
        await product.destroyPermanently()
      }
    })
  }
}
