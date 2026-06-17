# GraphQL Setup - Como Integrar com o App

## 1️⃣ Instalação de Dependências

```bash
npm install @apollo/client graphql
```

## 2️⃣ Wrap App com ApolloProvider

**App.tsx:**

```typescript
import { ApolloProvider } from '@apollo/client'
import { client } from './src/graphql'

export default function App() {
  return (
    <ApolloProvider client={client}>
      <NavigationContainer>
        {/* Stack, Tabs, etc */}
      </NavigationContainer>
    </ApolloProvider>
  )
}
```

## 3️⃣ Usar Hooks nos Componentes

**src/screens/login/index.tsx:**

```typescript
import { useAuth } from '@/graphql'

export const LoginScreen = ({ navigation }: any) => {
  const { login, loading } = useAuth()

  const handleLogin = async (email: string, password: string) => {
    const result = await login(email, password)
    if (result.success) {
      navigation.navigate('Main')
    }
  }

  // ...
}
```

**src/screens/home/index.tsx:**

```typescript
import { useProducts, useUnreadNotifications } from '@/graphql'

export const HomeScreen = ({ navigation }: any) => {
  const { products } = useProducts()
  const { count: unreadCount } = useUnreadNotifications()

  // Agora 'products' vem do GraphQL em vez de mockData
}
```

## 4️⃣ Configurar Backend GraphQL

### Option A: Apollo Server (Node.js)

```bash
npm init -y
npm install apollo-server-express express dotenv
```

**server.ts:**

```typescript
import { ApolloServer } from 'apollo-server-express'
import express from 'express'
import { readFileSync } from 'fs'

const typeDefs = readFileSync('./src/graphql/schema.graphql', 'utf-8')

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

const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: async ({ req }) => {
    const token = req.headers.authorization?.split(' ')[1]
    const user = token ? verifyToken(token) : null
    return { user }
  },
})

const app = express()
await server.start()
server.applyMiddleware({ app })

app.listen(4000, () => console.log('GraphQL running on :4000'))
```

### Option B: Usar Serviço Gerenciado

- [Apollo Studio Sandbox](https://sandbox.apollo.dev/) (testing)
- [GraphQL-as-a-Service](https://stepzen.com/)
- [Hasura](https://hasura.io/) (auto-generated GraphQL)

## 5️⃣ Environment Variables

**.env.local:**

```
GRAPHQL_URL=http://localhost:4000/graphql
```

**src/graphql/client.ts** já lê essa variável:

```typescript
uri: process.env.GRAPHQL_URL || 'http://localhost:4000/graphql'
```

## 6️⃣ Autenticação JWT

Backend deve retornar JWT no login:

```typescript
auth_login(email, password) {
  const user = findUser(email)
  const token = signJWT({ id: user.id, email: user.email })
  return { token, user }
}
```

Apollo Client injeta automaticamente em headers:

```typescript
Authorization: Bearer <token>
```

## 7️⃣ Migrations do Mock Data → GraphQL

**Antes (mock):**

```typescript
import { mockProducts } from '@/data/mockData'

const products = mockProducts
```

**Depois (GraphQL):**

```typescript
import { useProducts } from '@/graphql'

const { products } = useProducts()
```

## 8️⃣ Testing

### Usar Apollo Studio Sandbox

```bash
# Terminal 1: rodar servidor
npm run dev

# Terminal 2: abrir sandbox
http://localhost:4000/graphql
```

Testar queries/mutations:

```graphql
query GetProducts {
  products {
    id
    name
    category
  }
}

mutation CreateProduct($input: CreateProductInput!) {
  product_create(input: $input) {
    id
    name
  }
}
```

## 🔄 Fluxo de Migração Gradual

1. **Keep mocks** enquanto desenvolve
2. **Implement API** em paralelo
3. **Switch Apollo Provider** quando pronto
4. **Remove mockData** quando tudo funciona

```typescript
// Usar mocks enquanto GraphQL não está pronto
const { products } = process.env.USE_GRAPHQL 
  ? useProducts()
  : { products: mockProducts }
```

## 🐛 Debugging

### Apollo DevTools

```bash
npm install apollo-client-devtools
```

Debugger em Chrome:
- Abrir DevTools
- "Apollo" tab
- Ver queries/mutations/cache

### Console Logs

```typescript
const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
  connectToDevTools: true, // Enable DevTools
})
```

## 📚 Documentação

- [GraphQL Schema Design](./README.md)
- [Queries & Mutations](./queries/ e ./mutations/)
- [Custom Hooks](./hooks/)
- [Type Definitions](./types.ts)

## ✅ Checklist de Setup

- [ ] Instalar @apollo/client
- [ ] Wrap App com ApolloProvider
- [ ] Configurar backend GraphQL
- [ ] Implementar resolvers
- [ ] Testar queries/mutations
- [ ] Migrar componentes para hooks
- [ ] Remove mockData
- [ ] Setup autenticação JWT
- [ ] Deploy backend
- [ ] Atualizar GRAPHQL_URL em produção

---

**Pronto!** Seu app agora está pronto para escalar com GraphQL. 🚀
