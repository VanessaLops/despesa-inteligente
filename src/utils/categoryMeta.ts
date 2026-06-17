
import { ProductCategory, StorageLocation } from '../types'
import { COLORS } from '../theme/colors'

export interface Meta {
  icon: string
  color: string
  label: string
}

export const CATEGORY_META: Record<ProductCategory, Meta> = {
  frutas: { icon: 'food-apple', color: '#E74C3C', label: 'Frutas' },
  verduras: { icon: 'leaf', color: '#2ECC71', label: 'Verduras' },
  laticínios: { icon: 'cheese', color: '#F1C40F', label: 'Laticínios' },
  carnes: { icon: 'food-drumstick', color: '#E67E22', label: 'Carnes' },
  congelados: { icon: 'snowflake', color: '#3498DB', label: 'Congelados' },
  seco: { icon: 'rice', color: '#A0522D', label: 'Secos' },
  bebidas: { icon: 'bottle-soda-classic', color: '#9B59B6', label: 'Bebidas' },
  outro: { icon: 'food-variant', color: COLORS.gray600, label: 'Outros' },
}

export const LOCATION_META: Record<StorageLocation, Meta> = {
  geladeira: { icon: 'fridge-outline', color: COLORS.secondary, label: 'Geladeira' },
  freezer: { icon: 'snowflake', color: '#5DADE2', label: 'Freezer' },
  despensa: { icon: 'package-variant-closed', color: COLORS.primary, label: 'Despensa' },
}

export const getCategoryMeta = (category: ProductCategory): Meta =>
  CATEGORY_META[category] ?? CATEGORY_META.outro

export const getLocationMeta = (location: StorageLocation): Meta =>
  LOCATION_META[location]
