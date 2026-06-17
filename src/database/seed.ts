import { ProductDAO } from './dao/ProductDAO'
import { ShoppingDAO } from './dao/ShoppingDAO'
import { NotificationDAO } from './dao/NotificationDAO'

export async function seedDatabase() {
  try {
    const productCount = await ProductDAO.getAll()
    if (productCount.length > 0) {
      console.log('Database already seeded')
      return
    }

    console.log('Seeding database...')

    await ProductDAO.create({
      name: 'Leite Integral',
      category: 'laticínios',
      quantity: 2,
      unit: 'L',
      location: 'geladeira',
      expiryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      price: 4.5,
    })

    await ProductDAO.create({
      name: 'Alface Crespa',
      category: 'verduras',
      quantity: 3,
      unit: 'un',
      location: 'geladeira',
      expiryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      price: 2.0,
    })

    await ProductDAO.create({
      name: 'Arroz Integral',
      category: 'seco',
      quantity: 5,
      unit: 'kg',
      location: 'despensa',
      expiryDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString(),
      price: 8.0,
    })

    await ProductDAO.create({
      name: 'Banana',
      category: 'frutas',
      quantity: 6,
      unit: 'un',
      location: 'despensa',
      expiryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      price: 1.5,
    })

    await ProductDAO.create({
      name: 'Frango Congelado',
      category: 'carnes',
      quantity: 1,
      unit: 'kg',
      location: 'freezer',
      expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
      price: 15.0,
    })

    await ProductDAO.create({
      name: 'Azeite',
      category: 'seco',
      quantity: 1,
      unit: 'L',
      location: 'despensa',
      expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
      price: 12.0,
    })

    await ShoppingDAO.create({
      name: 'Queijo',
      category: 'laticínios',
      reason: 'acabou',
      quantity: 1,
      unit: 'kg',
      bought: false,
    })

    await ShoppingDAO.create({
      name: 'Tomate',
      category: 'verduras',
      reason: 'vencendo',
      quantity: 1,
      unit: 'kg',
      bought: false,
    })

    await NotificationDAO.create({
      type: 'vencimento',
      message: 'Banana vence em 2 dias',
      read: false,
    })

    await NotificationDAO.create({
      type: 'vencimento',
      message: 'Alface Crespa vence em 3 dias',
      read: false,
    })

    console.log('Database seeded successfully!')
  } catch (error) {
    console.error('Error seeding database:', error)
  }
}
