import { gql } from '@apollo/client'

export const GET_NOTIFICATIONS = gql`
  query GetNotifications {
    notifications {
      id
      type
      message
      read
      createdAt
    }
  }
`

export const GET_UNREAD_NOTIFICATIONS = gql`
  query GetUnreadNotifications {
    unreadNotifications {
      id
      type
      message
      read
      createdAt
    }
  }
`
