import { ProductLocalDataSourceImpl } from './data/datasources/local/ProductLocalDataSource'
import { ProductRepositoryImpl } from './data/repositories/ProductRepositoryImpl'
import { ProductMapper } from './data/mappers/ProductMapper'
import { ShoppingLocalDataSourceImpl } from './data/datasources/local/ShoppingLocalDataSource'
import { ShoppingRepositoryImpl } from './data/repositories/ShoppingRepositoryImpl'
import { ShoppingMapper } from './data/mappers/ShoppingMapper'
import { NotificationLocalDataSourceImpl } from './data/datasources/local/NotificationLocalDataSource'
import { NotificationRepositoryImpl } from './data/repositories/NotificationRepositoryImpl'
import { NotificationMapper } from './data/mappers/NotificationMapper'
import { CreateProduct } from './domain/usecases/products/CreateProduct'
import { GetAllProducts } from './domain/usecases/products/GetAllProducts'
import { UpdateProduct } from './domain/usecases/products/UpdateProduct'
import { DeleteProduct } from './domain/usecases/products/DeleteProduct'
import { AddShoppingItem } from './domain/usecases/shopping/AddShoppingItem'
import { ToggleShoppingItem } from './domain/usecases/shopping/ToggleShoppingItem'
import { CreateNotification } from './domain/usecases/notifications/CreateNotification'
import { MarkAsRead } from './domain/usecases/notifications/MarkAsRead'

export class ServiceLocator {
  private static instance: ServiceLocator

  private constructor() {}

  static getInstance(): ServiceLocator {
    if (!ServiceLocator.instance) {
      ServiceLocator.instance = new ServiceLocator()
    }
    return ServiceLocator.instance
  }

  getCreateProductUseCase(): CreateProduct {
    const localDataSource = new ProductLocalDataSourceImpl()
    const mapper = new ProductMapper()
    const repository = new ProductRepositoryImpl(localDataSource, mapper)
    return new CreateProduct(repository)
  }

  getGetAllProductsUseCase(): GetAllProducts {
    const localDataSource = new ProductLocalDataSourceImpl()
    const mapper = new ProductMapper()
    const repository = new ProductRepositoryImpl(localDataSource, mapper)
    return new GetAllProducts(repository)
  }

  getUpdateProductUseCase(): UpdateProduct {
    const localDataSource = new ProductLocalDataSourceImpl()
    const mapper = new ProductMapper()
    const repository = new ProductRepositoryImpl(localDataSource, mapper)
    return new UpdateProduct(repository)
  }

  getDeleteProductUseCase(): DeleteProduct {
    const localDataSource = new ProductLocalDataSourceImpl()
    const mapper = new ProductMapper()
    const repository = new ProductRepositoryImpl(localDataSource, mapper)
    return new DeleteProduct(repository)
  }

  getAddShoppingItemUseCase(): AddShoppingItem {
    const localDataSource = new ShoppingLocalDataSourceImpl()
    const mapper = new ShoppingMapper()
    const repository = new ShoppingRepositoryImpl(localDataSource, mapper)
    return new AddShoppingItem(repository)
  }

  getToggleShoppingItemUseCase(): ToggleShoppingItem {
    const localDataSource = new ShoppingLocalDataSourceImpl()
    const mapper = new ShoppingMapper()
    const repository = new ShoppingRepositoryImpl(localDataSource, mapper)
    return new ToggleShoppingItem(repository)
  }

  getCreateNotificationUseCase(): CreateNotification {
    const localDataSource = new NotificationLocalDataSourceImpl()
    const mapper = new NotificationMapper()
    const repository = new NotificationRepositoryImpl(localDataSource, mapper)
    return new CreateNotification(repository)
  }

  getMarkAsReadUseCase(): MarkAsRead {
    const localDataSource = new NotificationLocalDataSourceImpl()
    const mapper = new NotificationMapper()
    const repository = new NotificationRepositoryImpl(localDataSource, mapper)
    return new MarkAsRead(repository)
  }
}

export const serviceLocator = ServiceLocator.getInstance()
