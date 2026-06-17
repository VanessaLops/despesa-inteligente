export type ProductCategory = 'frutas' | 'verduras' | 'laticínios' | 'carnes' | 'congelados' | 'seco' | 'bebidas' | 'outro'

export type StorageLocation = 'geladeira' | 'freezer' | 'despensa'

export type ExpiryStatus = 'válido' | 'proximo' | 'vencido'

export type SubscriptionReason = 'acabou' | 'vencido' | 'vencendo' | 'manual'

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  createdAt: string
  updatedAt: string
}

export interface Product {
  id: string
  name: string
  category: ProductCategory
  quantity: number
  unit: string
  location: StorageLocation
  expiryDate: string
  price?: number
  barcode?: string
  imageUrl?: string
  createdAt: string
  updatedAt: string
}

export interface StockItem {
  id: string
  name: string
  category: ProductCategory
  unit: string
  total: number
  location: StorageLocation
}

export interface StockSummary {
  distinct: number
  units: number
}

export interface ShoppingItem {
  id: string
  name: string
  category: ProductCategory
  reason: SubscriptionReason
  bought: boolean
  quantity: number
  unit: string
  createdAt: string
}

export interface Notification {
  id: string
  type: string
  message: string
  read: boolean
  createdAt: string
}

export interface NotaFiscal {
  id: string
  store: string
  date: string
  total: number
  items: ImportedItem[]
  imageUrl?: string
  createdAt: string
}

export interface ImportedItem {
  name: string
  quantity: number
  unit: string
  category: ProductCategory
  price?: number
}

export interface AuthPayload {
  token: string
  user: User
}

export interface CreateProductInput {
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

export interface UpdateProductInput {
  name?: string
  category?: ProductCategory
  quantity?: number
  unit?: string
  location?: StorageLocation
  expiryDate?: string
  price?: number
}

export interface ImportProductInput {
  name: string
  quantity: number
  unit: string
  category: ProductCategory
  price?: number
}

export interface AddShoppingItemInput {
  name: string
  category: ProductCategory
  reason: SubscriptionReason
  quantity?: number
  unit?: string
}
