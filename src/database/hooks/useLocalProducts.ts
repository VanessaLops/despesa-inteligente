import { useLiveQuery } from '@nozbe/watermelondb/react'
import { useState } from 'react'
import { ProductDAO } from '../dao/ProductDAO'
import { serviceLocator } from '../../main'

export function useLocalProducts() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const products = useLiveQuery(() => ProductDAO.getAll()) || []

  const create = async (data: any) => {
    try {
      setLoading(true)
      const useCase = serviceLocator.getCreateProductUseCase()
      const product = await useCase.execute(data)
      setError(null)
      return product
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao criar produto'
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }

  const update = async (id: string, data: any) => {
    try {
      setLoading(true)
      const useCase = serviceLocator.getUpdateProductUseCase()
      const product = await useCase.execute({ id, ...data })
      setError(null)
      return product
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao atualizar produto'
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }

  const remove = async (id: string) => {
    try {
      setLoading(true)
      const useCase = serviceLocator.getDeleteProductUseCase()
      await useCase.execute(id)
      setError(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao deletar produto'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  const search = async (query: string) => {
    try {
      setLoading(true)
      return await ProductDAO.search(query)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao buscar produtos'
      setError(message)
      return []
    } finally {
      setLoading(false)
    }
  }

  return {
    products,
    loading,
    error,
    create,
    update,
    remove,
    search,
  }
}

export function useProductsByLocation(location: string) {
  const products = useLiveQuery(() => ProductDAO.getByLocation(location)) || []

  return { products }
}

export function useProductsByCategory(category: string) {
  const products = useLiveQuery(() => ProductDAO.getByCategory(category)) || []

  return { products }
}
