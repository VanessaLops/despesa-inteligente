# Login Screen Architecture

## 📐 Visão Geral

A tela de login foi estruturada seguindo padrões **enterprise** com separação clara de responsabilidades, componentes reutilizáveis e lógica centralizada. Inspirada em arquiteturas de aplicações bancárias.

---

## 🏗️ Estrutura de Pastas

```
src/screens/login/
├── index.tsx                    # Container (orquestrador principal)
├── types.ts                     # Tipos/Interfaces TypeScript
├── useAuthState.ts              # Hook customizado (lógica de estado)
├── README.md                    # Este arquivo
├── utils/
│   └── colors.ts                # Utilitários de manipulação de cores
├── components/                  # Componentes reutilizáveis
│   ├── AuthButton.tsx           # Botão genérico
│   ├── AuthInput.tsx            # Input genérico com validação
│   ├── AuthDivider.tsx          # Divisor "ou"
│   ├── OptionCard.tsx           # Card de opção
│   └── InfoBox.tsx              # Box informativo
└── screens/                     # Telas específicas
    ├── MenuScreen.tsx           # Menu principal
    ├── EmailPasswordScreen.tsx   # Formulário email/senha
    └── PhoneScreen.tsx          # Formulário telefone
```

---

## 🎯 Camadas de Responsabilidade

### 1. **Container (index.tsx)**
- **Responsabilidade**: Orquestração e navegação
- **O que faz**:
  - Gerencia qual tela renderizar (menu, email, phone)
  - Conecta ações dos componentes com a lógica (`useAuthState`)
  - Navegação entre rotas (voltando ou indo para Main)
  - Não tem estado próprio (puxa tudo de `useAuthState`)

```typescript
// Exemplo: quando usuário clica "Entrar"
onSubmit={async () => {
  const result = await auth.loginWithEmail(auth.email, auth.password)
  if (result.success) {
    navigation.navigate('Main') // Navega após sucesso
  }
}}
```

### 2. **Hook (useAuthState.ts)**
- **Responsabilidade**: Lógica de autenticação e estado
- **O que faz**:
  - Gerencia todo o estado (email, password, phone, loading, error)
  - Valida inputs
  - Chama APIs de autenticação
  - Retorna métodos padronizados
  - Independente de UI (pode ser reutilizado em qualquer lugar)

```typescript
// Hook não sabe nada sobre React Navigation
// Só retorna resultado de sucesso/erro
const result = await auth.loginWithEmail(email, password)
```

### 3. **Componentes Reutilizáveis (components/)**
- **Responsabilidade**: UI granular
- **Exemplos**:
  - `AuthButton`: apenas renderiza um botão (primary ou secondary)
  - `AuthInput`: renderiza um input com ícone e validação
  - `OptionCard`: card com ícone, título, descrição

**Vantagens**:
- Podem ser reusados em outras telas (Signup, ForgotPassword)
- Mudança de estilo em um lugar
- Fácil de testar isoladamente

```typescript
// Componente puro, sem lógica complexa
<AuthButton
  title="Entrar"
  onPress={handleLogin}
  loading={isLoading}
  variant="primary"
/>
```

### 4. **Telas Específicas (screens/)**
- **Responsabilidade**: Layout + props específicas
- **O que fazem**:
  - Montam a interface (layout)
  - Recebem dados via props
  - Chamam callbacks via props
  - Sem lógica de negócio (tudo vem de cima)

```typescript
// Tela é "burra" - só recebe dados
export function EmailPasswordScreen({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  onSubmit,
  // ... mais props
}) {
  return (
    <AuthInput
      value={email}
      onChangeText={onEmailChange}
      // ...
    />
  )
}
```

### 5. **Tipos (types.ts)**
- **Responsabilidade**: Contrato TypeScript
- **O que define**:
  - Interface `AuthState` (shape do estado)
  - Type `AuthMethod` (qual tela está ativa)
  - Interface `LoginResponse` (retorno de API)

```typescript
export type AuthMethod = 'menu' | 'email' | 'phone'

export interface AuthState {
  method: AuthMethod
  email: string
  password: string
  phone: string
  loading: boolean
  error: string | null
}
```

---

## 🔄 Fluxo de Dados

```
User clicks button
    ↓
Screen prop.onPress() called
    ↓
Container receives event
    ↓
Container calls auth.method()
    ↓
useAuthState validates + calls API
    ↓
Returns result { success, error }
    ↓
Container checks result
    ↓
If success → navigate('Main')
If error → UI shows error message (via error state)
```

---

## 📝 Como Adicionar Nova Tela

Se você quer adicionar login por Face ID:

**1. Atualizar types.ts:**
```typescript
export type AuthMethod = 'menu' | 'email' | 'phone' | 'faceId'
```

**2. Adicionar método em useAuthState.ts:**
```typescript
const loginWithFaceId = useCallback(async () => {
  setState(prev => ({ ...prev, loading: true }))
  try {
    // Lógica Face ID
    const result = await faceIDAPI.authenticate()
    return { success: true, token: result.token }
  } catch (err) {
    return { success: false, message: err.message }
  }
}, [])
```

**3. Criar FaceIdScreen.tsx:**
```typescript
export function FaceIdScreen({ onSubmit, loading, error }) {
  return <AuthButton title="Autenticar com Face ID" onPress={onSubmit} loading={loading} />
}
```

**4. Renderizar em index.tsx:**
```typescript
if (auth.method === 'faceId') {
  return <FaceIdScreen onSubmit={handleFaceId} ... />
}
```

**Pronto!** Nenhuma outra tela é afetada.

---

## ✅ Benefícios Dessa Arquitetura

| Aspecto | Benefício |
|--------|-----------|
| **Manutenção** | Mudança de estilo? Só edita um componente |
| **Testabilidade** | Hook pode ser testado sem UI |
| **Reutilização** | Componentes usam em Signup, ForgotPassword, etc |
| **Escalabilidade** | Adicionar novo método é 3 pequenas mudanças |
| **Debugging** | Fácil saber onde está o problema (camada bem definida) |
| **Onboarding** | Novo dev entende a estrutura rapidamente |

---

## 🔐 Integração com Backend

Os TODO commentários mostram onde integrar:

**Em useAuthState.ts:**
```typescript
const loginWithEmail = async (email, password) => {
  // TODO: Substituir mock por:
  const response = await fetch('https://api.example.com/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const data = await response.json()
  // Salvar token em AsyncStorage
  // Retornar { success: data.success, token: data.token }
}
```

---

## 📚 Exemplos de Componentes Reutilizáveis

### AuthButton
```typescript
// Pode ser usado assim:
<AuthButton title="Entrar" onPress={login} loading={loading} variant="primary" />
<AuthButton title="Cancelar" onPress={goBack} variant="secondary" />
```

### AuthInput
```typescript
// Com ou sem ícone, com ou sem erro:
<AuthInput
  label="Email"
  value={email}
  onChangeText={setEmail}
  icon="email-outline"
  error={emailError}
/>
```

### InfoBox
```typescript
// 3 tipos: info, warning, error
<InfoBox message="Verifique seu email" type="info" />
<InfoBox message="Será cobrado uma taxa" type="warning" />
<InfoBox message="Falha ao conectar" type="error" />
```

---

## 🚀 Próximos Passos

1. **Integrar Google Sign-In** (no `loginWithGoogle()`)
2. **Integrar Phone Auth** (no `loginWithPhone()`)
3. **Criar tela de verificação de SMS**
4. **Testes unitários** (hook pode ser testado isoladamente)
5. **Testes de integração** (UI + hook junto)

---

## 📞 Support

- Dúvidas sobre arquitetura? Veja a estrutura de pastas acima
- Adicionar novo componente? Coloque em `components/`
- Adicionar lógica? Coloque em `useAuthState.ts`
- Adicionar nova tela? Crie em `screens/` e renderize em `index.tsx`

**Keep it clean.** 🧼
