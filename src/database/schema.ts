import { appSchema, tableSchema } from '@nozbe/watermelondb'

export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'products',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'category', type: 'string' },
        { name: 'quantity', type: 'number' },
        { name: 'unit', type: 'string' },
        { name: 'location', type: 'string' },
        { name: 'expiry_date', type: 'string' },
        { name: 'price', type: 'number', isOptional: true },
        { name: 'barcode', type: 'string', isOptional: true },
        { name: 'image_url', type: 'string', isOptional: true },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'shopping_items',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'category', type: 'string' },
        { name: 'reason', type: 'string' },
        { name: 'bought', type: 'boolean', default: false },
        { name: 'quantity', type: 'number', isOptional: true },
        { name: 'unit', type: 'string', isOptional: true },
        { name: 'created_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'notifications',
      columns: [
        { name: 'type', type: 'string' },
        { name: 'message', type: 'string' },
        { name: 'read', type: 'boolean', default: false },
        { name: 'created_at', type: 'number' },
      ],
    }),
  ],
})
