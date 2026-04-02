# ARCHITECTURE.md

## Visão geral

O frontend do NPR é organizado por bounded contexts leves.

A arquitetura prioriza simplicidade e separação por domínio.

---

## Estrutura

src/

- app
- shared
- auth
- collection-points

---

## Contextos

### app

Responsável por:

- bootstrap da aplicação
- providers globais
- router
- tema

---

### shared

Contém:

- componentes reutilizáveis
- layouts
- utilitários
- tipos comuns

Regra: só entra aqui se for reutilizado por mais de um contexto

---

### auth

Responsável por:

- autenticação
- sessão do usuário
- integração futura com API de auth

---

### collection-points

Contexto principal do MVP.

Responsável por:

- listagem de pontos de coleta
- filtros
- cadastro
- detalhes

---

## Regra principal

Sempre colocar código no contexto antes de promover para shared.

---

## Fluxo de dados

UI -> Hook (Query/Mutation) -> API -> Backend

---

## Separação de responsabilidades

- API: chamada HTTP
- Hook: integração com TanStack Query
- Component: UI
- Page: composição de tela

---

## Escalabilidade futura

Possível adicionar:

- geolocation
- mapas
- favoritos
- autenticação avançada