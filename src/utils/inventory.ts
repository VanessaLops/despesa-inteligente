
import { Product, ProductCategory, ShoppingItem } from '../types'
import { getExpiryInfo } from './productStatus'

export interface StockItem {
  name: string
  category: ProductCategory
  unit: string
  total: number
  entries: number
}

export function getStock(products: Product[]): StockItem[] {
  const mapa: Record<string, StockItem> = {}

  products.forEach((p) => {
    const chave = `${p.name}__${p.unit}`
    if (!mapa[chave]) {
      mapa[chave] = {
        name: p.name,
        category: p.category,
        unit: p.unit,
        total: 0,
        entries: 0,
      }
    }
    mapa[chave].total += p.quantity
    mapa[chave].entries += 1
  })

  return Object.values(mapa).sort((a, b) => a.name.localeCompare(b.name))
}

export function getStockSummary(products: Product[]) {
  const stock = getStock(products)
  return {
    distinct: stock.length,
    units: products.reduce((acc, p) => acc + p.quantity, 0),
  }
}

export function getShoppingList(
  products: Product[],
  manualList: ShoppingItem[]
): ShoppingItem[] {
  const auto: ShoppingItem[] = []

  products.forEach((p) => {
    const { status } = getExpiryInfo(p.expiryDate)
    if (status === 'vencido') {
      auto.push({
        id: `auto-${p.id}`,
        name: p.name,
        quantity: p.quantity,
        category: p.category,
        bought: false,
        reason: 'vencido',
      })
    } else if (status === 'proximo') {
      auto.push({
        id: `auto-${p.id}`,
        name: p.name,
        quantity: p.quantity,
        category: p.category,
        bought: false,
        reason: 'vencendo',
      })
    }
  })

  const nomesAuto = new Set(auto.map((i) => i.name.toLowerCase()))
  const manuais = manualList.filter((i) => !nomesAuto.has(i.name.toLowerCase()))

  return [...auto, ...manuais]
}

export function getReasonMeta(reason?: ShoppingItem['reason']) {
  switch (reason) {
    case 'vencido':
      return { label: 'Venceu', color: '#C0392B' }
    case 'vencendo':
      return { label: 'Vence em breve', color: '#F39C12' }
    case 'acabou':
      return { label: 'Acabou', color: '#E74C3C' }
    default:
      return { label: 'Na lista', color: '#3498DB' }
  }
}
