import { useMutation, useQuery } from '@apollo/client'
import { CREATE_PRODUCT, DELETE_PRODUCT, IMPORT_PRODUCTS, UPDATE_PRODUCT } from '../mutations/products'
import { GET_PRODUCTS, GET_STOCK, GET_STOCK_SUMMARY } from '../queries/products'

export function useProducts() {
  const { data, loading, error, refetch } = useQuery(GET_PRODUCTS)
  const [createMutation] = useMutation(CREATE_PRODUCT)
  const [updateMutation] = useMutation(UPDATE_PRODUCT)
  const [deleteMutation] = useMutation(DELETE_PRODUCT)
  const [importMutation] = useMutation(IMPORT_PRODUCTS)

  const create = async (input: any) => {
    const result = await createMutation({ variables: { input } })
    refetch()
    return result.data?.product_create
  }

  const update = async (id: string, input: any) => {
    const result = await updateMutation({ variables: { id, input } })
    refetch()
    return result.data?.product_update
  }

  const remove = async (id: string) => {
    await deleteMutation({ variables: { id } })
    refetch()
  }

  const importProducts = async (items: any[]) => {
    const result = await importMutation({ variables: { items } })
    refetch()
    return result.data?.product_import
  }

  return {
    products: data?.products || [],
    loading,
    error,
    create,
    update,
    remove,
    importProducts,
    refetch,
  }
}

export function useStock() {
  const { data, loading, error, refetch } = useQuery(GET_STOCK)

  return {
    stock: data?.stock || [],
    loading,
    error,
    refetch,
  }
}

export function useStockSummary() {
  const { data, loading, error } = useQuery(GET_STOCK_SUMMARY)

  return {
    summary: data?.stockSummary,
    loading,
    error,
  }
}
