import { gql } from '@apollo/client'

export const GET_PRODUCTS = gql`
  query GetProducts {
    products {
      id
      name
      category
      quantity
      unit
      location
      expiryDate
      price
      barcode
      imageUrl
      createdAt
      updatedAt
    }
  }
`

export const GET_PRODUCT = gql`
  query GetProduct($id: ID!) {
    product(id: $id) {
      id
      name
      category
      quantity
      unit
      location
      expiryDate
      price
      barcode
      imageUrl
      createdAt
      updatedAt
    }
  }
`

export const GET_STOCK = gql`
  query GetStock {
    stock {
      id
      name
      category
      unit
      total
      location
    }
  }
`

export const GET_STOCK_SUMMARY = gql`
  query GetStockSummary {
    stockSummary {
      distinct
      units
    }
  }
`
