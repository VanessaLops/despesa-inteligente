import { useMutation, useQuery } from '@apollo/client'
import {
  ADD_SHOPPING_ITEM,
  CLEAR_SHOPPING_LIST,
  REMOVE_SHOPPING_ITEM,
  TOGGLE_SHOPPING_ITEM,
} from '../mutations/shopping'
import { GET_SHOPPING_LIST } from '../queries/shopping'

export function useShopping() {
  const { data, loading, error, refetch } = useQuery(GET_SHOPPING_LIST)
  const [addMutation] = useMutation(ADD_SHOPPING_ITEM)
  const [removeMutation] = useMutation(REMOVE_SHOPPING_ITEM)
  const [toggleMutation] = useMutation(TOGGLE_SHOPPING_ITEM)
  const [clearMutation] = useMutation(CLEAR_SHOPPING_LIST)

  const add = async (input: any) => {
    const result = await addMutation({ variables: { input } })
    refetch()
    return result.data?.shopping_add
  }

  const remove = async (id: string) => {
    await removeMutation({ variables: { id } })
    refetch()
  }

  const toggle = async (id: string) => {
    const result = await toggleMutation({ variables: { id } })
    return result.data?.shopping_toggle
  }

  const clear = async (reason?: string) => {
    await clearMutation({ variables: { reason } })
    refetch()
  }

  return {
    items: data?.shoppingList || [],
    loading,
    error,
    add,
    remove,
    toggle,
    clear,
    refetch,
  }
}
