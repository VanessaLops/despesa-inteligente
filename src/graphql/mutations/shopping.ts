import { gql } from '@apollo/client'

export const ADD_SHOPPING_ITEM = gql`
  mutation AddShoppingItem($input: AddShoppingItemInput!) {
    shopping_add(input: $input) {
      id
      name
      category
      reason
      bought
      quantity
      unit
      createdAt
    }
  }
`

export const REMOVE_SHOPPING_ITEM = gql`
  mutation RemoveShoppingItem($id: ID!) {
    shopping_remove(id: $id)
  }
`

export const TOGGLE_SHOPPING_ITEM = gql`
  mutation ToggleShoppingItem($id: ID!) {
    shopping_toggle(id: $id) {
      id
      bought
    }
  }
`

export const CLEAR_SHOPPING_LIST = gql`
  mutation ClearShoppingList($reason: SubscriptionReason) {
    shopping_clear(reason: $reason)
  }
`
