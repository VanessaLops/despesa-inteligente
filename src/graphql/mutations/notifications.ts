import { gql } from '@apollo/client'

export const MARK_NOTIFICATION_AS_READ = gql`
  mutation MarkNotificationAsRead($id: ID!) {
    notification_markAsRead(id: $id) {
      id
      read
    }
  }
`

export const DELETE_NOTIFICATION = gql`
  mutation DeleteNotification($id: ID!) {
    notification_delete(id: $id)
  }
`
