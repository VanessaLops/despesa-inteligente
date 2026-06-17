import { gql } from '@apollo/client'

export const GET_SHOPPING_LIST = gql`
  query GetShoppingList {
    shoppingList {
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
