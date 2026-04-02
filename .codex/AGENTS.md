# AGENTS.md

## Objetivo

Este repositório contém o frontend do projeto Natureza Prioridade Renovada (NPR).

O objetivo é construir um MVP simples, consistente e evolutivo, consumindo a API NPR.

Este arquivo orienta agentes de IA a realizar alterações seguras e alinhadas com a arquitetura.

---

## Stack obrigatória

- Docker leve e otimizado para dev, prod e ci
- React
- Vite
- Material UI (MUI)
- TanStack Query
- React Router
- Biome
- Typescript

---

## Princípios

- Priorizar simplicidade sobre abstração
- Implementar apenas o necessário para o MVP
- Manter consistência de naming
- Evitar código genérico prematuro
- Evitar criar camadas desnecessárias

---

## Arquitetura

- Organização por bounded context
- Cada contexto contém sua própria API, hooks, componentes e páginas
- Shared deve conter apenas código realmente reutilizável

---

## Convenções de hooks

- Leitura: `use*Query`
- Escrita: `use*Mutation`

Exemplos:

- useCollectionPointsQuery
- useCollectionPointQuery
- useCreateCollectionPointMutation

---

## Convenções de API

- Chamadas HTTP ficam em `*/api`
- Hooks ficam em `*/hooks`
- Componentes não devem acessar HTTP diretamente

---

## Regras de implementação

- Não misturar lógica de API com UI
- Não criar estado global desnecessário
- Usar TanStack Query para estado remoto
- Manter componentes pequenos e focados

---

## O que evitar

- Abstrações genéricas prematuras
- Hooks reutilizáveis sem necessidade real
- Overengineering
- Mover tudo para shared sem critério

---

## Antes de implementar

Sempre validar:

1. Isso já existe?
2. Está no contexto correto?
3. É necessário para o MVP?
4. Está seguindo naming padrão?