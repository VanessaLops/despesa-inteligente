import { Model } from '@nozbe/watermelondb'
import { field, date } from '@nozbe/watermelondb/decorators'

export class Product extends Model {
  static table = 'products'

  @field('name') name!: string
  @field('category') category!: string
  @field('quantity') quantity!: number
  @field('unit') unit!: string
  @field('location') location!: string
  @field('expiry_date') expiryDate!: string
  @field('price') price?: number
  @field('barcode') barcode?: string
  @field('image_url') imageUrl?: string
  @date('created_at') createdAt!: Date
  @date('updated_at') updatedAt!: Date
}

export class ShoppingItem extends Model {
  static table = 'shopping_items'

  @field('name') name!: string
  @field('category') category!: string
  @field('reason') reason!: string
  @field('bought') bought!: boolean
  @field('quantity') quantity?: number
  @field('unit') unit?: string
  @date('created_at') createdAt!: Date
}

export class Notification extends Model {
  static table = 'notifications'

  @field('type') type!: string
  @field('message') message!: string
  @field('read') read!: boolean
  @date('created_at') createdAt!: Date
}
