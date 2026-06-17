import { gql } from '@apollo/client'

export const SIGNUP = gql`
  mutation Signup($email: String!, $password: String!, $name: String!) {
    auth_signup(email: $email, password: $password, name: $name) {
      token
      user {
        id
        email
        name
        avatar
      }
    }
  }
`

export const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    auth_login(email: $email, password: $password) {
      token
      user {
        id
        email
        name
        avatar
      }
    }
  }
`

export const LOGOUT = gql`
  mutation Logout {
    auth_logout
  }
`
