import { useLocalProducts } from './useLocalProducts'
import { syncService } from '../sync'
import { useCallback } from 'react'

export function useSyncedProducts() {
  const local = useLocalProducts()

  const createWithSync = useCallback(
    async (data: any) => {
      const product = await local.create(data)
      if (product) {
        await syncService.syncProductCreate(product)
      }
      return product
    },
    [local]
  )

  const updateWithSync = useCallback(
    async (id: string, data: any) => {
      const product = await local.update(id, data)
      if (product) {
        await syncService.syncProductUpdate(id, product)
      }
      return product
    },
    [local]
  )

  const removeWithSync = useCallback(
    async (id: string) => {
      await local.remove(id)
      await syncService.syncProductDelete(id)
    },
    [local]
  )

  return {
    products: local.products,
    loading: local.loading,
    error: local.error,
    create: createWithSync,
    update: updateWithSync,
    remove: removeWithSync,
    search: local.search,
  }
}
