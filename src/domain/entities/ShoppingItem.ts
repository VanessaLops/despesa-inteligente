import { ProductCategory } from './Product'

export type SubscriptionReason = 'acabou' | 'vencido' | 'vencendo' | 'manual'

export interface ShoppingItem {
  id: string
  name: string
  category: ProductCategory
  reason: SubscriptionReason
  bought: boolean
  quantity?: number
  unit?: string
  createdAt: Date
  updatedAt: Date
}

export class ShoppingItemEntity implements ShoppingItem {
  id: string
  name: string
  category: ProductCategory
  reason: SubscriptionReason
  bought: boolean
  quantity?: number
  unit?: string
  createdAt: Date
  updatedAt: Date

  constructor(
    id: string,
    name: string,
    category: ProductCategory,
    reason: SubscriptionReason,
    bought: boolean,
    createdAt: Date,
    updatedAt: Date,
    quantity?: number,
    unit?: string
  ) {
    this.id = id
    this.name = name
    this.category = category
    this.reason = reason
    this.bought = bought
    this.quantity = quantity
    this.unit = unit
    this.createdAt = createdAt
    this.updatedAt = updatedAt
  }
}
