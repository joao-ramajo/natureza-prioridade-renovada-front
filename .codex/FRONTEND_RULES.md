# FRONTEND_RULES.md

## Estrutura por contexto

Cada contexto pode conter:

- api
- hooks
- components
- pages
- types
- constants
- mappers

---

## Naming

### Hooks

- Query: useSomethingQuery
- Mutation: useSomethingMutation

---

### Componentes

- Nome descritivo
- Baseado no domínio

Exemplos:

- CollectionPointCard
- CollectionPointForm
- CollectionPointFilters

---

### Páginas

- Nome + Page

Exemplos:

- HomePage
- CreateCollectionPointPage
- CollectionPointDetailsPage

---

## API

- Toda chamada HTTP deve estar em `api`
- Não usar fetch/axios diretamente em componentes

---

## Query Keys

Centralizar em shared/lib/queryKeys.ts

Exemplo:

- collectionPoints
- collectionPointById

---

## Estado

- Server state: TanStack Query
- UI state: useState
- Evitar estado global

---

## Formulários

- Simples
- Validação básica
- Sem libs pesadas no MVP

---

## Componentização

- Componentes pequenos
- Evitar componentes gigantes
- Separar lógica e UI

---

## Estilo

- Usar MUI
- Evitar CSS manual quando possível