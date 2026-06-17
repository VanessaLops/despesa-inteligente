export type ProductCategory = 'frutas' | 'verduras' | 'laticínios' | 'carnes' | 'congelados' | 'seco' | 'bebidas' | 'outro'
export type StorageLocation = 'geladeira' | 'freezer' | 'despensa'
export type ExpiryStatus = 'válido' | 'proximo' | 'vencido'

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
  createdAt: Date
  updatedAt: Date
}

export class ProductEntity implements Product {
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
  createdAt: Date
  updatedAt: Date

  constructor(
    id: string,
    name: string,
    category: ProductCategory,
    quantity: number,
    unit: string,
    location: StorageLocation,
    expiryDate: string,
    createdAt: Date,
    updatedAt: Date,
    price?: number,
    barcode?: string,
    imageUrl?: string
  ) {
    this.id = id
    this.name = name
    this.category = category
    this.quantity = quantity
    this.unit = unit
    this.location = location
    this.expiryDate = expiryDate
    this.price = price
    this.barcode = barcode
    this.imageUrl = imageUrl
    this.createdAt = createdAt
    this.updatedAt = updatedAt
  }
}
