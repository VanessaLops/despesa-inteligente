import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite'
import { Database } from '@nozbe/watermelondb'
import { schema } from './schema'
import { Product, ShoppingItem, Notification } from './models'

const adapter = new SQLiteAdapter({
  schema,
  jsi: true,
  onSetUpError: (error) => {
    console.error('Database setup error:', error)
  },
})

export const db = new Database({
  adapter,
  modelClasses: [Product, ShoppingItem, Notification],
})

export { Product, ShoppingItem, Notification }
export { ProductDAO, ShoppingDAO, NotificationDAO } from './dao'
export { useLocalProducts, useProductsByLocation, useProductsByCategory } from './hooks/useLocalProducts'
export { useLocalShopping } from './hooks/useLocalShopping'
export { useLocalNotifications } from './hooks/useLocalNotifications'
export { seedDatabase } from './seed'
export { schema } from './schema'
