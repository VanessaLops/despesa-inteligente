import { useLiveQuery } from '@nozbe/watermelondb/react'
import { useState } from 'react'
import { ShoppingDAO } from '../dao/ShoppingDAO'
import { serviceLocator } from '../../main'

export function useLocalShopping() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const items = useLiveQuery(() => ShoppingDAO.getAll()) || []
  const pending = useLiveQuery(() => ShoppingDAO.getPending()) || []

  const add = async (data: any) => {
    try {
      setLoading(true)
      const useCase = serviceLocator.getAddShoppingItemUseCase()
      const item = await useCase.execute(data)
      setError(null)
      return item
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao adicionar item'
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }

  const toggle = async (id: string) => {
    try {
      setLoading(true)
      const useCase = serviceLocator.getToggleShoppingItemUseCase()
      await useCase.execute(id)
      setError(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao atualizar item'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  const remove = async (id: string) => {
    try {
      setLoading(true)
      await ShoppingDAO.delete(id)
      setError(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao deletar item'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  const clear = async () => {
    try {
      setLoading(true)
      await ShoppingDAO.clearBought()
      setError(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao limpar lista'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return {
    items,
    pending,
    loading,
    error,
    add,
    toggle,
    remove,
    clear,
  }
}
