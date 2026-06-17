# 🗺️ ROADMAP DE ARQUITETURA - Despensa Inteligente

**Data:** 2026-06-17  
**Versão:** 1.0 (Clean Code Architecture)  
**Status Geral:** ✅ Fase 1 Implementada | ⏳ Fase 2 Preparada

---

## 📍 ONDE ESTAMOS AGORA (Fase 1)

### Estado Atual: **Offline-First com Clean Architecture**

```
┌─────────────────────────────────────────────────────────────────┐
│                    APLICAÇÃO MOBILE (React Native)              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  PRESENTATION LAYER ✅ IMPLEMENTADO                      │   │
│  │  ├─ Screens (Home, Purchases, Notifications, Scanner)   │   │
│  │  ├─ Components (ScreenHeader, ProductCard, etc)         │   │
│  │  └─ Hooks refatorados (useLocalProducts, etc)           │   │
│  │      └─ Usam ServiceLocator para injetar Use Cases      │   │
│  └─────────────────────────────────────────────────────────┘   │
│                          ↓                                      │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  DOMAIN LAYER ✅ IMPLEMENTADO (Lógica Pura)             │   │
│  │  ├─ Entities (Product, ShoppingItem, Notification)      │   │
│  │  ├─ Repository Interfaces                               │   │
│  │  └─ 8 Use Cases (Create, Update, Delete, Toggle, etc)  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                          ↓                                      │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  DATA LAYER ✅ IMPLEMENTADO (Local-only)                │   │
│  │  ├─ LocalDataSources                                    │   │
│  │  │  ├─ ProductLocalDataSourceImpl ✅                     │   │
│  │  │  ├─ ShoppingLocalDataSourceImpl ✅                    │   │
│  │  │  └─ NotificationLocalDataSourceImpl ✅                │   │
│  │  ├─ RepositoryImpl (Orquestram DataSources)             │   │
│  │  │  ├─ ProductRepositoryImpl ✅                          │   │
│  │  │  ├─ ShoppingRepositoryImpl ✅                         │   │
│  │  │  └─ NotificationRepositoryImpl ✅                     │   │
│  │  ├─ Mappers (Entity ↔ Model)                           │   │
│  │  │  ├─ ProductMapper ✅                                 │   │
│  │  │  ├─ ShoppingMapper ✅                                │   │
│  │  │  └─ NotificationMapper ✅                            │   │
│  │  └─ RemoteDataSources ⏳ (Vazio, pronto para usar)     │   │
│  └─────────────────────────────────────────────────────────┘   │
│                          ↓                                      │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  INFRA LAYER ✅ PARCIALMENTE IMPLEMENTADO               │   │
│  │  ├─ Database                                             │   │
│  │  │  ├─ WatermelonDB Setup ✅                            │   │
│  │  │  ├─ SQLite Schema ✅                                 │   │
│  │  │  ├─ DAO Layer ✅                                     │   │
│  │  │  └─ Database Models ✅                               │   │
│  │  └─ HTTP/GraphQL                                        │   │
│  │     ├─ Apollo Client Setup ✅ (definido)                │   │
│  │     ├─ GraphQL Schema ✅ (definido)                     │   │
│  │     ├─ Queries ✅ (definidas)                           │   │
│  │     ├─ Mutations ✅ (definidas)                         │   │
│  │     └─ Integração ❌ (não conectada)                    │   │
│  └─────────────────────────────────────────────────────────┘   │
│                          ↓                                      │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  DEPENDENCY INJECTION ✅ IMPLEMENTADO                    │   │
│  │  └─ ServiceLocator (main.ts)                            │   │
│  │     ├─ 8 Factory Methods                                │   │
│  │     └─ Sem dependências externas                        │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                    WatermelonDB/SQLite
                        (Local Storage)
```

---

## ✅ CAMADAS IMPLEMENTADAS (Fase 1)

### 1. **PRESENTATION LAYER** ✅

| Componente | Status | Localização | Descrição |
|-----------|--------|-------------|-----------|
| Screens | ✅ | `src/screens/` | Home, Purchases, Notifications, Scanner, etc |
| Components | ✅ | `src/screens/*/` | ScreenHeader, ProductCard, ItemList |
| Hooks Refatorados | ✅ | `src/database/hooks/` | useLocalProducts, useLocalShopping, useLocalNotifications |
| ServiceLocator Bridge | ✅ | `src/database/hooks/` | Hooks chamam Use Cases via ServiceLocator |

**O que faz:**
- Exibe dados na tela
- Captura input do usuário
- Chama hooks para operações
- Hooks chamam Use Cases (desacoplado!)

---

### 2. **DOMAIN LAYER** ✅

| Componente | Status | Localização | Descrição |
|-----------|--------|-------------|-----------|
| Entities | ✅ | `src/domain/entities/` | Product, ShoppingItem, Notification |
| Repositories (Interfaces) | ✅ | `src/domain/repositories/` | ProductRepository, ShoppingRepository, NotificationRepository |
| Use Cases | ✅ | `src/domain/usecases/` | 8 use cases (Create, Update, Delete, Toggle, etc) |

**O que faz:**
- Define WHAT (o que fazer)
- Regras de negócio puras
- Zero dependências de frameworks
- 100% testável (mock de repositories)

---

### 3. **DATA LAYER** ✅

#### A. DataSources (Local) ✅

| Componente | Status | Localização | Descrição |
|-----------|--------|-------------|-----------|
| ProductLocalDataSourceImpl | ✅ | `src/data/datasources/local/` | Interface com ProductDAO |
| ShoppingLocalDataSourceImpl | ✅ | `src/data/datasources/local/` | Interface com ShoppingDAO |
| NotificationLocalDataSourceImpl | ✅ | `src/data/datasources/local/` | Interface com NotificationDAO |

#### B. RepositoryImpl ✅

| Componente | Status | Localização | Descrição |
|-----------|--------|-------------|-----------|
| ProductRepositoryImpl | ✅ | `src/data/repositories/` | Orquestra LocalDataSource + Mapper |
| ShoppingRepositoryImpl | ✅ | `src/data/repositories/` | Orquestra LocalDataSource + Mapper |
| NotificationRepositoryImpl | ✅ | `src/data/repositories/` | Orquestra LocalDataSource + Mapper |

#### C. Mappers ✅

| Componente | Status | Localização | Descrição |
|-----------|--------|-------------|-----------|
| ProductMapper | ✅ | `src/data/mappers/` | Entity ↔ Model conversion |
| ShoppingMapper | ✅ | `src/data/mappers/` | Entity ↔ Model conversion |
| NotificationMapper | ✅ | `src/data/mappers/` | Entity ↔ Model conversion |

#### D. RemoteDataSources ⏳

| Componente | Status | Localização | Descrição |
|-----------|--------|-------------|-----------|
| ProductRemoteDataSourceImpl | ⏳ | `src/data/datasources/remote/` | Pronto para implementar (GraphQL) |
| ShoppingRemoteDataSourceImpl | ⏳ | `src/data/datasources/remote/` | Pronto para implementar (GraphQL) |
| NotificationRemoteDataSourceImpl | ⏳ | `src/data/datasources/remote/` | Pronto para implementar (GraphQL) |

**O que faz:**
- Define HOW (como fazer)
- Implementa interfaces de domain
- Orquestra data sources
- Converte entre camadas

---

### 4. **INFRA LAYER** ✅ (Parcial)

#### A. Database ✅

| Componente | Status | Localização | Descrição |
|-----------|--------|-------------|-----------|
| WatermelonDB Setup | ✅ | `src/database/index.ts` | Inicialização |
| SQLite Schema | ✅ | `src/database/schema.ts` | 3 tabelas (products, shopping_items, notifications) |
| Database Models | ✅ | `src/database/models.ts` | ORM com decorators |
| ProductDAO | ✅ | `src/database/dao/` | CRUD para Products |
| ShoppingDAO | ✅ | `src/database/dao/` | CRUD para Shopping Items |
| NotificationDAO | ✅ | `src/database/dao/` | CRUD para Notifications |
| Seed Data | ✅ | `src/database/seed.ts` | Bootstrap data para desenvolvimento |

#### B. HTTP/GraphQL ✅ (Definido, não integrado)

| Componente | Status | Localização | Descrição |
|-----------|--------|-------------|-----------|
| Apollo Client Setup | ✅ | `src/graphql/client.ts` | Configurado, pronto para usar |
| GraphQL Schema | ✅ | `src/graphql/schema.graphql` | 8 types, 13 queries, 13 mutations |
| GraphQL Types | ✅ | `src/graphql/types.ts` | TypeScript types gerados |
| Queries | ✅ | `src/graphql/queries/` | Definidas (user, products, shopping, notifications) |
| Mutations | ✅ | `src/graphql/mutations/` | Definidas (auth, products, shopping, notifications) |
| Hooks | ✅ | `src/graphql/hooks/` | useAuth, useProducts, useShopping, useNotifications |

**O que faz:**
- Acesso concreto aos dados
- WatermelonDB: persistência local
- GraphQL: pronto para sincronização futura
- DAO: ponte entre camadas

---

### 5. **DEPENDENCY INJECTION** ✅

| Componente | Status | Localização | Descrição |
|-----------|--------|-------------|-----------|
| ServiceLocator | ✅ | `src/main.ts` | 8 factory methods |
| Singleton Pattern | ✅ | `src/main.ts` | Uma instância de cada Use Case |
| Factory Methods | ✅ | `src/main.ts` | Cria cadeia completa (DataSource → Repository → UseCase) |

**O que faz:**
- Injeção de dependência
- Factory pattern para criar Use Cases
- Sem frameworks (sem decorators, sem "inversion of control")
- Simples e eficiente

---

## 📋 FLUXO ATUAL (Fase 1)

```
1. Usuário interage com Component
   ↓
2. Component chama Hook (useLocalProducts)
   ↓
3. Hook pega Use Case do ServiceLocator
   const useCase = serviceLocator.getCreateProductUseCase()
   ↓
4. Hook chama Use Case
   const result = await useCase.execute(data)
   ↓
5. Use Case valida e chama Repository
   this.repository.create(entity)
   ↓
6. Repository chama LocalDataSource
   this.localDataSource.create(model)
   ↓
7. LocalDataSource chama DAO
   ProductDAO.create(data)
   ↓
8. DAO persiste em WatermelonDB/SQLite
   ✅ Dado salvo LOCALMENTE
   ↓
9. Hook atualiza estado
   setState(...)
   ↓
10. Component re-renderiza com novo dado
    ✅ UI atualizada
```

---

## 🚀 FASES FUTURAS

### FASE 2: ⏳ SYNC COM BACKEND (ETA: Próximas sprints)

**Objetivo:** Sincronizar dados locais com servidor GraphQL

```
┌─────────────────────────────────────────────────────────────────┐
│                    APLICAÇÃO MOBILE                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  PRESENTATION LAYER (SEM MUDANÇAS)                       │   │
│  │  ├─ Screens ✅                                           │   │
│  │  ├─ Components ✅                                        │   │
│  │  └─ Hooks ✅ (MESMAS!)                                  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                          ↓                                      │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  DOMAIN LAYER (SEM MUDANÇAS)                             │   │
│  │  ├─ Entities ✅                                          │   │
│  │  ├─ Repositories ✅ (MESMAS INTERFACES!)                │   │
│  │  └─ Use Cases ✅ (MESMOS!)                              │   │
│  └─────────────────────────────────────────────────────────┘   │
│                          ↓                                      │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  DATA LAYER (ATUALIZADO)                                 │   │
│  │  ├─ LocalDataSources ✅ (MANTÉM)                        │   │
│  │  ├─ RemoteDataSources ⏳ → ✅ (IMPLEMENTAR)            │   │
│  │  ├─ RepositoryImpl ⏳ → ✅ (ATUALIZAR para sync)       │   │
│  │  │  ├─ Lê de local SEMPRE                              │   │
│  │  │  ├─ Escreve em local SEMPRE                         │   │
│  │  │  └─ Sincroniza com remoto (background)             │   │
│  │  └─ Mappers ✅ (MANTÉM)                                │   │
│  └─────────────────────────────────────────────────────────┘   │
│                          ↓                                      │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  INFRA LAYER (EXPANDIDO)                                 │   │
│  │  ├─ Database ✅ (MANTÉM - WatermelonDB)                │   │
│  │  └─ HTTP/GraphQL ⏳ → ✅ (INTEGRAR)                    │   │
│  │     ├─ Apollo Client ✅ (USAR)                          │   │
│  │     ├─ Queries ✅ (USAR)                                │   │
│  │     ├─ Mutations ✅ (USAR)                              │   │
│  │     └─ Background Sync ⏳ (IMPLEMENTAR)                │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                 ↙ (Local)              ↘ (Remoto)
        WatermelonDB/SQLite          GraphQL Backend
            (Sempre)                    (Quando online)
```

**O que muda:**
- ✅ `ProductRepositoryImpl` adiciona `remoteDataSource`
- ✅ Novo método em RepositoryImpl: `syncToBackend()`
- ✅ `ProductRemoteDataSourceImpl` implementa (GraphQL calls)
- ❌ Tudo mais continua igual!

**Exemplo de código (Fase 2):**

```typescript
// src/data/repositories/ProductRepositoryImpl.ts
class ProductRepositoryImpl implements ProductRepository {
  constructor(
    private localDataSource: ProductLocalDataSource,
    private remoteDataSource: ProductRemoteDataSource, // ← NOVO
    private mapper: ProductMapper
  ) {}

  async create(product: Omit<ProductEntity, 'id'>) {
    // 1. Sempre salva local PRIMEIRO (offline-first)
    const localModel = await this.localDataSource.create(...)
    
    // 2. Tenta sincronizar com backend
    try {
      await this.remoteDataSource.create(localModel)
    } catch (error) {
      // Se falhar, queue para sincronizar depois
      await this.queueSync('create', localModel)
    }
    
    return this.mapper.toDomain(localModel)
  }
}
```

**Tarefas Fase 2:**

- [ ] Implementar `ProductRemoteDataSourceImpl` (chama Apollo)
- [ ] Implementar `ShoppingRemoteDataSourceImpl`
- [ ] Implementar `NotificationRemoteDataSourceImpl`
- [ ] Adicionar `remoteDataSource` no RepositoryImpl
- [ ] Implementar `queueSync()` para offline queue
- [ ] Implementar background sync trigger
- [ ] Testes de sincronização
- [ ] Tratamento de conflitos (local vs remoto)

**Tempo estimado:** 

---

### FASE 3: ⏳ CLOUD-FIRST (ETA: Futuro distante)

**Objetivo:** Migrar de offline-first para cloud-first (se necessário)

```
Trocar ordem de prioridade:
- Fase 1: Local PRIMEIRO, depois sincroniza
- Fase 3: Remoto PRIMEIRO, local é cache

Mudança: 2 linhas no RepositoryImpl!
```

**Tarefas Fase 3:**

- [ ] Primacy switch (remoto primeiro)
- [ ] Cache invalidation strategy
- [ ] Progressive offline support

---

### FASE 4: ⏳ MULTIPLE DATA SOURCES (ETA: Futuro distante)

**Objetivo:** Suportar múltiplas fontes (GraphQL + REST + WebSocket)

```
Adicionar novos DataSources sem mudança em ninguém:
- GraphQL ✅ (Fase 2)
- REST API ⏳
- WebSocket (real-time) ⏳
```

---

## 📊 MATRIZ DE IMPLEMENTAÇÃO

### Por Camada

| Camada | Status | Fase | Features |
|--------|--------|------|----------|
| **Presentation** | ✅ 100% | 1 | Screens, Components, Hooks refatorados |
| **Domain** | ✅ 100% | 1 | Entities, Repositories, 8 Use Cases |
| **Data (Local)** | ✅ 100% | 1 | LocalDataSources, RepositoryImpl, Mappers |
| **Data (Remote)** | ⏳ 0% | 2 | RemoteDataSources, GraphQL integration |
| **Infra (Database)** | ✅ 100% | 1 | WatermelonDB, SQLite, DAOs |
| **Infra (HTTP)** | ✅ 50% | 2 | Apollo setup ✅, Integration ⏳ |
| **DI** | ✅ 100% | 1 | ServiceLocator, 8 factories |
| **Testing** | ⏳ 0% | 3 | Unit tests, Integration tests |
| **CI/CD** | ⏳ 0% | 3 | Automated tests, Deploy pipeline |

### Por Feature

| Feature | Status | Quando |
|---------|--------|--------|
| Create Product | ✅ Offline | Fase 1 |
| Read Products | ✅ Offline | Fase 1 |
| Update Product | ✅ Offline | Fase 1 |
| Delete Product | ✅ Offline | Fase 1 |
| Sync to Backend | ⏳ | Fase 2 |
| Real-time Updates | ⏳ | Fase 3 |
| Offline Queueing | ⏳ | Fase 2 |
| Conflict Resolution | ⏳ | Fase 2 |
| Multi-device Sync | ⏳ | Fase 3 |

---

## 🎯 MÉTRICAS & SAÚDE

### Qualidade de Código

| Métrica | Status |
|---------|--------|
| TypeScript Errors (src/data, src/main) | ✅ 0 |
| Unused Imports | ✅ 0 |
| Unused Variables | ✅ 0 |
| Code Duplication | ✅ Mínimo |
| Test Coverage | ⏳ 0% |
| SOLID Principles | ✅ Aplicados |

### Arquitetura

| Aspecto | Score |
|--------|-------|
| Separação de Responsabilidades | 10/10 |
| Testabilidade | 10/10 |
| Escalabilidade | 9/10 |
| Manutenibilidade | 10/10 |
| Flexibilidade (trocar datasources) | 10/10 |

---

## 🔑 PONTOS-CHAVE PARA DEVS

### ✅ O Que Está Pronto

1. **Lógica de negócio isolada** (Domain Layer)
   - Teste Use Cases sem UI/DB
   - Mock fácil de repositories

2. **Persistência local funcionando** (Data Layer + Infra)
   - Todos os CRUD funcionando
   - App 100% offline

3. **Injeção de dependência** (ServiceLocator)
   - Sem framework
   - Simples e eficiente

4. **Padrão estabelecido**
   - Adicionar nova feature = 1 camada por vez
   - Mudanças localizadas

### ⏳ O Que Falta

1. **Sincronização com backend** (Fase 2)
   - RemoteDataSources vazios
   - GraphQL desconectado

2. **Testes automatizados** (Fase 3)
   - Sem cobertura de testes
   - Setup de jest necessário

3. **CI/CD** (Fase 3)
   - Sem pipeline de deploy
   - Sem testes automáticos

### 💡 Boas Práticas ao Contribuir

**Ao criar nova feature:**

```
Step 1: Domain
  └─ domain/entities/ + domain/repositories/ + domain/usecases/
     (Lógica pura, sem dependências externas)

Step 2: Data
  └─ data/datasources/ + data/repositories/ + data/mappers/
     (Implementação concreta)

Step 3: Infra
  └─ database/ (setup necessário)

Step 4: Presentation
  └─ screens/ + hooks/ (UI)

Step 5: ServiceLocator
  └─ src/main.ts (factory method)

NÃO PULE PASSOS!
NÃO MISTURE CAMADAS!
```

---

## 📚 DOCUMENTAÇÃO RELACIONADA

| Documento | Descrição |
|-----------|-----------|
| [CLEAN_ARCHITECTURE.md](CLEAN_ARCHITECTURE.md) | Fundamentos da arquitetura |
| [ARCHITECTURE_REFACTOR_COMPLETE.md](ARCHITECTURE_REFACTOR_COMPLETE.md) | O que foi refatorado |
| [ARCHITECTURE_GUIDE.md](ARCHITECTURE_GUIDE.md) | Quick start para devs |
| [REFACTOR_STATUS.md](REFACTOR_STATUS.md) | Status e métricas |
| [FLUXO_ARQUITETURA.md](FLUXO_ARQUITETURA.md) | Diagrama de fluxo detalhado |

---


---

## 🎓 Como Ler Este Documento
4. **Entendendo arquitetura:** Leia [CLEAN_ARCHITECTURE.md](CLEAN_ARCHITECTURE.md)

---

**Última atualização:** 2026-06-17  
**Responsável:** Vanessa Lopes
**Status:** ✅ Pronto para revisão e implementação
