export interface Notification {
  id: string
  type: string
  message: string
  read: boolean
  createdAt: Date
  updatedAt: Date
}

export class NotificationEntity implements Notification {
  id: string
  type: string
  message: string
  read: boolean
  createdAt: Date
  updatedAt: Date

  constructor(
    id: string,
    type: string,
    message: string,
    read: boolean,
    createdAt: Date,
    updatedAt: Date
  ) {
    this.id = id
    this.type = type
    this.message = message
    this.read = read
    this.createdAt = createdAt
    this.updatedAt = updatedAt
  }
}
