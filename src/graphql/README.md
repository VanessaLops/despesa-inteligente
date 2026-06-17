# GraphQL - Despensa Inteligente

Estrutura GraphQL completa com queries, mutations, subscriptions e hooks customizados.

## 📁 Estrutura

```
src/graphql/
├── schema.graphql              # Schema GraphQL (tipos, queries, mutations)
├── client.ts                   # Apollo Client setup
├── index.ts                    # Exports centralizados
├── queries/
│   ├── user.ts                 # Queries de usuário
│   ├── products.ts             # Queries de produtos/estoque
│   ├── shopping.ts             # Queries de shopping list
│   └── notifications.ts        # Queries de notificações
├── mutations/
│   ├── auth.ts                 # Mutations de autenticação
│   ├── products.ts             # Mutations de produtos
│   ├── shopping.ts             # Mutations de shopping
│   └── notifications.ts        # Mutations de notificações
└── hooks/
    ├── useAuth.ts              # Hook de autenticação
    ├── useProducts.ts          # Hooks de produtos
    ├── useShopping.ts          # Hook de shopping
    └── useNotifications.ts     # Hooks de notificações
```

## 🚀 Uso

### Autenticação

```typescript
import { useAuth } from '@/graphql'

export function LoginScreen() {
  const { user, loading, login } = useAuth()

  const handleLogin = async (email: string, password: string) => {
    const result = await login(email, password)
    if (result.success) {
      navigate('Main')
    }
  }

  return (
    // UI
  )
}
```

### Produtos

```typescript
import { useProducts, useStock } from '@/graphql'

export function HomeScreen() {
  const { products, create, importProducts } = useProducts()
  const { stock } = useStock()

  const handleImport = async (items) => {
    await importProducts(items)
  }

  return (
    // UI
  )
}
```

### Shopping List

```typescript
import { useShopping } from '@/graphql'

export function PurchasesScreen() {
  const { items, add, toggle, remove } = useShopping()

  return (
    // UI
  )
}
```

### Notificações

```typescript
import { useNotifications, useUnreadNotifications } from '@/graphql'

export function NotificationsScreen() {
  const { notifications, markAsRead } = useNotifications()
  const { unread, count } = useUnreadNotifications()

  return (
    // UI
  )
}
```

## 📝 Query Example

```typescript
const { data, loading, error } = useQuery(GET_PRODUCTS)

const products = data?.products || []

return (
  <View>
    {loading && <Loader />}
    {error && <ErrorMessage message={error.message} />}
    {products.map(product => (
      <ProductCard key={product.id} product={product} />
    ))}
  </View>
)
```

## ✏️ Mutation Example

```typescript
const { add, loading, error } = useShopping()

const handleAddItem = async () => {
  const item = await add({
    name: 'Leite',
    category: 'laticínios',
    reason: 'vencendo',
    quantity: 2,
    unit: 'L',
  })
  
  if (item) {
    showSuccess('Item adicionado!')
  }
}

return (
  <Button
    title="Adicionar"
    onPress={handleAddItem}
    loading={loading}
  />
)
```

## 🔄 Real-time with Subscriptions

Subscriptions para atualizações em tempo real (ainda não implementadas):

```typescript
import { useSubscription } from '@apollo/client'
import PRODUCT_UPDATED from '@/graphql'

export function ProductDetail({ productId }) {
  const { data, error } = useSubscription(PRODUCT_UPDATED, {
    variables: { id: productId }
  })

  return (
    // Atualiza automaticamente quando o servidor envia mudanças
  )
}
```

## 🔐 Autenticação

O Apollo Client injeta automaticamente o token JWT em headers:

```typescript
authorization: Bearer <token>
```

Token é armazenado em `AsyncStorage` após login bem-sucedido.

## 🚀 Setup Completo (Backend)

Quando integrar com backend real:

### 1. Instalar dependências
```bash
npm install @apollo/client graphql
```

### 2. Configurar Apollo Server (backend)
```bash
npm install apollo-server-express express
```

### 3. Implementar resolvers
```typescript
const resolvers = {
  Query: {
    products: async (_, __, { user }) => {
      return Product.find({ userId: user.id })
    },
  },
  Mutation: {
    product_create: async (_, { input }, { user }) => {
      return Product.create({ ...input, userId: user.id })
    },
  },
}
```

### 4. Passar URL da API
```typescript
const API_URL = process.env.GRAPHQL_URL || 'http://localhost:4000/graphql'
```

## 📊 Schema Overview

### Types Principais
- **User**: Dados do usuário autenticado
- **Product**: Item de despensa
- **StockItem**: Produto consolidado no estoque
- **ShoppingItem**: Item na lista de compras
- **Notification**: Alerta do sistema

### Operations
- **Queries**: Leitura de dados (read-only)
- **Mutations**: Escrita/modificação de dados
- **Subscriptions**: Atualizações em tempo real (websocket)

## 🎯 Fluxo de Dados

```
Component
    ↓
Hook (useProducts)
    ↓
Query/Mutation (GET_PRODUCTS, CREATE_PRODUCT)
    ↓
Apollo Client
    ↓
GraphQL Server
    ↓
Database
```

## 💡 Tips

1. **Sempre use hooks** - Nunca use `useQuery`/`useMutation` diretamente
2. **Refactor regularmente** - Queries mudando? Atualize tudo em um lugar
3. **Cache management** - Apollo cache é automático, mas cuidado com stale data
4. **Error handling** - Sempre cheque `error` nos hooks
5. **Loading states** - Sempre mostre feedback ao usuário

## 🔗 Relacionados

- [Backend GraphQL Setup Guide](../../ROADMAP.md) - Fase 2
- [Apollo Client Docs](https://www.apollographql.com/docs/react/)
- [GraphQL Best Practices](https://graphql.org/learn/)
