
export type StorageLocation = 'geladeira' | 'freezer' | 'despensa';

export type ProductCategory =
  | 'frutas'
  | 'verduras'
  | 'laticínios'
  | 'carnes'
  | 'congelados'
  | 'seco'
  | 'bebidas'
  | 'outro';

export interface Product {
  id: string;
  name: string;
  barcode?: string;
  quantity: number;
  unit: string;
  expiryDate: string;
  location: StorageLocation;
  category: ProductCategory;
  image?: string;
  dateAdded: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Notification {
  id: string;
  type: 'vencimento' | 'acabou' | 'alerta';
  productName: string;
  message: string;
  expiryDate?: string;
  read: boolean;
  createdAt: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  category: ProductCategory;
  bought: boolean;
  reason?: 'acabou' | 'vencido' | 'vencendo' | 'manual';
}

export interface ImportedItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category: ProductCategory;
  price?: number;
}

export interface NotaFiscal {
  store: string;
  date: string;
  total: number;
  items: ImportedItem[];
}
