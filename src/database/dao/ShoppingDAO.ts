import { Q } from '@nozbe/watermelondb'
import { db, ShoppingItem } from '../index'

export class ShoppingDAO {
  static async getAll(): Promise<ShoppingItem[]> {
    return db.get('shopping_items').query().fetch()
  }

  static async getPending(): Promise<ShoppingItem[]> {
    return db.get('shopping_items').query(Q.where('bought', false)).fetch()
  }

  static async getBought(): Promise<ShoppingItem[]> {
    return db.get('shopping_items').query(Q.where('bought', true)).fetch()
  }

  static async create(data: Partial<ShoppingItem>): Promise<ShoppingItem> {
    return db.write(async () => {
      return db.get('shopping_items').create((item) => {
        item.name = data.name || ''
        item.category = data.category || ''
        item.reason = data.reason || 'manual'
        item.bought = data.bought || false
        item.quantity = data.quantity
        item.unit = data.unit
      })
    })
  }

  static async toggleBought(id: string): Promise<ShoppingItem> {
    return db.write(async () => {
      const item = await db.get('shopping_items').find(id)
      await item.update((i) => {
        i.bought = !i.bought
      })
      return item
    })
  }

  static async delete(id: string): Promise<void> {
    return db.write(async () => {
      const item = await db.get('shopping_items').find(id)
      await item.destroyPermanently()
    })
  }

  static async clearBought(): Promise<void> {
    return db.write(async () => {
      const items = await this.getBought()
      for (const item of items) {
        await item.destroyPermanently()
      }
    })
  }

  static async deleteAll(): Promise<void> {
    return db.write(async () => {
      const items = await this.getAll()
      for (const item of items) {
        await item.destroyPermanently()
      }
    })
  }
}
