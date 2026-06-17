import {
  CREATE_PRODUCT,
  UPDATE_PRODUCT,
  DELETE_PRODUCT,
  IMPORT_PRODUCTS,
} from '../graphql'
import {
  ADD_SHOPPING_ITEM,
  TOGGLE_SHOPPING_ITEM,
  REMOVE_SHOPPING_ITEM,
} from '../graphql'
import {
  MARK_NOTIFICATION_AS_READ,
  DELETE_NOTIFICATION,
} from '../graphql'

export class SyncService {
  private static instance: SyncService

  private constructor() {}

  static getInstance() {
    if (!SyncService.instance) {
      SyncService.instance = new SyncService()
    }
    return SyncService.instance
  }

  async syncProductCreate(product: any) {
    try {
      console.log('Syncing product create to GraphQL:', product.name)
    } catch (error) {
      console.error('Sync error:', error)
    }
  }

  async syncProductUpdate(id: string) {
    try {
      console.log('Syncing product update:', id)
    } catch (error) {
      console.error('Sync error:', error)
    }
  }

  async syncProductDelete(id: string) {
    try {
      console.log('Syncing product delete:', id)
    } catch (error) {
      console.error('Sync error:', error)
    }
  }

  async syncShoppingToggle(id: string, bought: boolean) {
    try {
      console.log('Syncing shopping toggle:', id, 'bought:', bought)
    } catch (error) {
      console.error('Sync error:', error)
    }
  }

  async syncNotificationRead(id: string) {
    try {
      console.log('Syncing notification read:', id)
    } catch (error) {
      console.error('Sync error:', error)
    }
  }
}

export const syncService = SyncService.getInstance()
