# Database - SQLite com WatermelonDB

Banco de dados offline local usando **WatermelonDB** (SQLite otimizado para React Native).

## 📁 Estrutura

```
src/database/
├── schema.ts                   # Definição de tabelas
├── models.ts                   # Models ORM
├── index.ts                    # Setup do banco
├── seed.ts                     # Dados iniciais
├── dao/
│   ├── ProductDAO.ts           # CRUD de produtos
│   ├── ShoppingDAO.ts          # CRUD de shopping list
│   └── NotificationDAO.ts      # CRUD de notificações
└── hooks/
    ├── useLocalProducts.ts     # Hook de produtos
    ├── useLocalShopping.ts     # Hook de shopping
    └── useLocalNotifications.ts # Hook de notificações
```

## 🚀 Uso

### Criar Produto

```typescript
import { useLocalProducts } from '@/database/hooks/useLocalProducts'

export function AddProductScreen() {
  const { create, loading } = useLocalProducts()

  const handleCreate = async () => {
    const product = await create({
      name: 'Leite',
      category: 'laticínios',
      quantity: 2,
      unit: 'L',
      location: 'geladeira',
      expiryDate: '2026-07-15',
      price: 4.50,
    })

    if (product) {
      alert('Produto criado!')
    }
  }

  return (
    <Button onPress={handleCreate} loading={loading} title="Criar" />
  )
}
```

### Listar Produtos

```typescript
import { useLocalProducts } from '@/database/hooks/useLocalProducts'

export function ProductListScreen() {
  const { products } = useLocalProducts()

  return (
    <FlatList
      data={products}
      renderItem={({ item }) => <ProductCard product={item} />}
      keyExtractor={(p) => p.id}
    />
  )
}
```

### Gerenciar Shopping List

```typescript
import { useLocalShopping } from '@/database/hooks/useLocalShopping'

export function ShoppingScreen() {
  const { items, pending, add, toggle, remove } = useLocalShopping()

  const handleAddItem = async () => {
    await add({
      name: 'Queijo',
      category: 'laticínios',
      reason: 'acabou',
      bought: false,
    })
  }

  const handleToggle = async (id: string) => {
    await toggle(id)
  }

  return (
    // Renderiza items com toggle e delete
  )
}
```

### Notificações

```typescript
import { useLocalNotifications } from '@/database/hooks/useLocalNotifications'

export function NotificationsScreen() {
  const { notifications, unread, unreadCount, create, markAsRead } = useLocalNotifications()

  const handleCreateAlert = async () => {
    await create({
      type: 'vencimento',
      message: 'Leite vence em 2 dias',
      read: false,
    })
  }

  const handleRead = async (id: string) => {
    await markAsRead(id)
  }

  return (
    // Renderiza notifications com unread badge
  )
}
```

## 📊 Schema

### Products Table

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | string | ID único |
| name | string | Nome do produto |
| category | string | Categoria (frutas, verduras, etc) |
| quantity | number | Quantidade |
| unit | string | Unidade (kg, L, un, cx) |
| location | string | Local (geladeira, freezer, despensa) |
| expiry_date | string | Data de validade |
| price | number? | Preço |
| barcode | string? | Código de barras |
| image_url | string? | URL da imagem |
| created_at | timestamp | Data de criação |
| updated_at | timestamp | Última atualização |

### Shopping Items Table

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | string | ID único |
| name | string | Nome do item |
| category | string | Categoria |
| reason | string | Motivo (acabou, vencido, vencendo, manual) |
| bought | boolean | Comprado? |
| quantity | number? | Quantidade |
| unit | string? | Unidade |
| created_at | timestamp | Data de criação |

### Notifications Table

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | string | ID único |
| type | string | Tipo (vencimento, estoque, etc) |
| message | string | Mensagem |
| read | boolean | Lida? |
| created_at | timestamp | Data de criação |

## 🔄 DAOs (Data Access Objects)

### ProductDAO

```typescript
ProductDAO.getAll()                    // Todos os produtos
ProductDAO.getById(id)                 // Por ID
ProductDAO.getByLocation(location)     // Por local
ProductDAO.getByCategory(category)     // Por categoria
ProductDAO.create(data)                // Criar
ProductDAO.update(id, data)            // Atualizar
ProductDAO.delete(id)                  // Deletar
ProductDAO.search(query)               // Buscar por nome
ProductDAO.deleteAll()                 // Deletar tudo
```

### ShoppingDAO

```typescript
ShoppingDAO.getAll()                   // Todos os itens
ShoppingDAO.getPending()               // Não comprados
ShoppingDAO.getBought()                // Comprados
ShoppingDAO.create(data)               // Criar
ShoppingDAO.toggleBought(id)           // Marcar/desmarcar
ShoppingDAO.delete(id)                 // Deletar
ShoppingDAO.clearBought()              // Limpar comprados
ShoppingDAO.deleteAll()                // Deletar tudo
```

### NotificationDAO

```typescript
NotificationDAO.getAll()               // Todas as notificações
NotificationDAO.getUnread()            // Não lidas
NotificationDAO.getUnreadCount()       // Contador
NotificationDAO.create(data)           // Criar
NotificationDAO.markAsRead(id)         // Marcar como lida
NotificationDAO.delete(id)             // Deletar
NotificationDAO.deleteAll()            // Deletar tudo
```

## 🌱 Seed Database

Dados iniciais são carregados automaticamente na primeira inicialização:

```typescript
import { seedDatabase } from '@/database/seed'

// No App.tsx ou boot
useEffect(() => {
  seedDatabase()
}, [])
```

Adicionará 6 produtos, 2 itens na lista e 2 notificações.

## ⚡ Performance

WatermelonDB é **super rápido** porque:
- ✅ SQLite nativo (não JavaScript)
- ✅ Lazy loading automático
- ✅ Queries otimizadas
- ✅ Observables eficientes

**Live queries** (`useLiveQuery`) atualizam a UI em tempo real.

## 🔄 Sincronização com Backend

Quando integrar com backend GraphQL:

```typescript
// 1. Baixar dados do servidor
const products = await fetchProductsFromAPI()

// 2. Salvar localmente
for (const product of products) {
  await ProductDAO.create(product)
}

// 3. Usar local para tudo
const { products: local } = useLocalProducts()

// 4. Sincronizar mudanças
useEffect(() => {
  // Quando usuário cria/edita/deleta local,
  // enviar para servidor
  syncToServer()
}, [products])
```

## 🗑️ Limpeza

Limpar dados manualmente:

```typescript
import { ProductDAO, ShoppingDAO, NotificationDAO } from '@/database'

const clearAllData = async () => {
  await ProductDAO.deleteAll()
  await ShoppingDAO.deleteAll()
  await NotificationDAO.deleteAll()
}
```

## 📱 Storage

- **Espaço**: Até 100MB (limite do SQLite em Android)
- **Velocidade**: Queries em < 100ms
- **Persistence**: Dados persistem entre app restarts

## 🛠️ Debugging

Inspecionar banco de dados:

```typescript
import { db } from '@/database'

// Ver todas as tabelas
console.log(db.collections)

// Contar registros
const productCount = (await ProductDAO.getAll()).length
```

## 🚀 Next Steps

1. ✅ Setup SQLite com WatermelonDB
2. ✅ Models e DAOs implementados
3. ✅ Hooks customizados prontos
4. ⏳ Migrar componentes de mockData → hooks locais
5. ⏳ Integrar com GraphQL backend
6. ⏳ Sincronização automática

---

**Seu app agora tem banco de dados offline poderoso!** 🎉
