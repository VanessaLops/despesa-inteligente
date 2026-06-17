import { useLocalShopping } from './useLocalShopping'
import { syncService } from '../sync'
import { useCallback } from 'react'

export function useSyncedShopping() {
  const local = useLocalShopping()

  const toggleWithSync = useCallback(
    async (id: string) => {
      await local.toggle(id)
      const item = local.items.find((i) => i.id === id)
      if (item) {
        await syncService.syncShoppingToggle(id, item.bought)
      }
    },
    [local]
  )

  const addWithSync = useCallback(
    async (data: any) => {
      const item = await local.add(data)
      if (item) {
        await syncService.syncProductCreate(item)
      }
      return item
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
    items: local.items,
    pending: local.pending,
    loading: local.loading,
    error: local.error,
    add: addWithSync,
    toggle: toggleWithSync,
    remove: removeWithSync,
    clear: local.clear,
  }
}
