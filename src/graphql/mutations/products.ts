import { gql } from '@apollo/client'

export const CREATE_PRODUCT = gql`
  mutation CreateProduct($input: CreateProductInput!) {
    product_create(input: $input) {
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
    }
  }
`

export const UPDATE_PRODUCT = gql`
  mutation UpdateProduct($id: ID!, $input: UpdateProductInput!) {
    product_update(id: $id, input: $input) {
      id
      name
      category
      quantity
      unit
      location
      expiryDate
      price
      updatedAt
    }
  }
`

export const DELETE_PRODUCT = gql`
  mutation DeleteProduct($id: ID!) {
    product_delete(id: $id)
  }
`

export const IMPORT_PRODUCTS = gql`
  mutation ImportProducts($items: [ImportProductInput!]!) {
    product_import(items: $items) {
      id
      name
      category
      quantity
      unit
      location
      expiryDate
      price
      createdAt
    }
  }
`
