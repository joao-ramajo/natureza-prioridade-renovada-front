# API_CONTRACT.md

## Visão geral

API do projeto **Natureza Prioridade Renovada (NPR)**.

A API utiliza:

- Autenticação via Bearer Token (JWT)
- Header obrigatório: `X-Api-Key`
- Base URL configurável via variável `endpoint`

---

## Ambientes

### Local
- Base URL: http://localhost/api :contentReference[oaicite:0]{index=0}

### Produção
- Base URL: http://npr.salgadinhos-web.blog/api :contentReference[oaicite:1]{index=1}

---

## Autenticação

### Login

POST `/auth/login`

Headers:
- X-Api-Key: {{apiToken}}

Body:
```json
{
  "email": "string",
  "password": "string"
}
````

Exemplo:

```json
{
  "email": "joao.ramajo@gmail.com",
  "password": "12345678"
}
```

Resposta esperada:

```json
{
  "access_token": "62|JEQRobKIsQ12BI312QfZXPAevQos0ALUWehuSxkN2acd4e55",
  "token_type": "Bearer",
  "user": {
    "email": "joao.ramajo@gmail.com",
    "name": "João ramajo"
  }
}
```

Observação:

* O `access_token` deve ser armazenado e utilizado como Bearer Token nas próximas requisições 

---

### Registro de usuário

POST `/auth/register`

Headers:

* X-Api-Key: {{apiToken}}

Body:

```json
{
  "email": "string",
  "name": "string",
  "password": "string",
  "password_confirmation": "string"
}
```

Exemplo:

```json
{
  "email": "joao.ramajo@gmail.com",
  "name": "João ramajo",
  "password": "12345678",
  "password_confirmation": "12345678"
}
```

Respostas esperadas

email ja utilizado 422

```json
{
  "message": "Este email não está disponivel."
}
```

conta registrada com sucesso 200

 ```json
 {
  "message": "Conta registrada com sucesso !"
}
```



---

## Collection Points (Pontos de coleta)

---

### Listar pontos de coleta

GET `/collection-points`

Headers:

* X-Api-Key: {{apiToken}}
* Authorization: Bearer {{token}}

Query params:

| Param  | Tipo   | Descrição               |
| ------ | ------ | ----------------------- |
| search | string | termo de busca a partir do nome do ponto de coleta         |
| all    | bool   | retorna todos registros em todos os status (por padrao nao utilizar)|

Exemplo:

```
/collection-points?search=coleta
```

Retorno esperado

```json

  "current_page": 1,
  "data": [
    {
      "id": "4af8fa99-4ca6-4e4a-bedc-1a408c3b41bb",
      "name": "Ponto de coleta",
      "principal_image": "collection_points/l8tMk676UVKMyEoiMVjqPqzZTc8wenxbPA2D5VFb.png",
      "category": "ecologico",
      "status": "active",
      "address": "Rua campo grande",
      "city": "Carapicuiba",
      "state": "SP",
      "lat": null,
      "lng": null,
      "created_by": {
        "name": "João ramajo",
        "email": "joao.ramajo@gmail.com"
      },
      "created_at": "2026-03-28T14:29:06.000000Z",
      "updated_at": "2026-03-28T14:29:06.000000Z"
    },
    {
      "id": "ace70d2c-5bf6-45bb-8952-dfbdcee50840",
      "name": "Ponto de coleta",
      "principal_image": "collection_points/EW7lcBTvBNXiTvx0R0AoAtyaRHUXhHDsJIkyYYoi.png",
      "category": "reciclagem",
      "status": "active",
      "address": "Rua campo grande, 244",
      "city": "carapicuiba",
      "state": "SP",
      "lat": null,
      "lng": null,
      "created_by": {
        "name": "John Doe",
        "email": "john.doe@gmail.com"
      },
      "created_at": "2026-01-31T15:31:06.000000Z",
      "updated_at": "2026-01-31T15:31:06.000000Z"
    },
    {
      "id": "b43b62d0-3264-4a12-8141-7fd3b5537910",
      "name": "Ponto de coleta",
      "principal_image": "collection_points/BNlYho8zSJRG3daEnqNe0wEr3uTQ2h8Nh23mDOuq.png",
      "category": "reciclagem",
      "status": "active",
      "address": "Rua campo grande, 244",
      "city": "carapicuiba",
      "state": "SP",
      "lat": null,
      "lng": null,
      "created_by": {
        "name": "John Doe",
        "email": "john.doe@gmail.com"
      },
      "created_at": "2026-01-31T14:52:05.000000Z",
      "updated_at": "2026-01-31T14:52:05.000000Z"
    },
    {
      "id": "0c632de4-e11b-4fc0-bc07-56031f989000",
      "name": "Ponto de coleta",
      "principal_image": "collection_points/ndIs8l9MEJAW4DqcpLBu3HmBhKqQ6Ci6fa76g7DS.png",
      "category": "reciclagem",
      "status": "active",
      "address": "Rua campo grande, 244",
      "city": "carapicuiba",
      "state": "SP",
      "lat": null,
      "lng": null,
      "created_by": {
        "name": "John Doe",
        "email": "john.doe@gmail.com"
      },
      "created_at": "2026-01-31T14:13:20.000000Z",
      "updated_at": "2026-01-31T14:13:20.000000Z"
    },
    {
      "id": "cf01e66c-7bc7-41dc-9504-23f0f735d9df",
      "name": "Ponto de coleta",
      "principal_image": "collection_points/5Oqa5xBHdYLlcMe4LFtUDDmndEoW4gIO7WTDGh1C.png",
      "category": "reciclagem",
      "status": "active",
      "address": "Rua campo grande, 244",
      "city": "carapicuiba",
      "state": "SP",
      "lat": null,
      "lng": null,
      "created_by": {
        "name": "John Doe",
        "email": "john.doe@gmail.com"
      },
      "created_at": "2026-01-31T13:54:42.000000Z",
      "updated_at": "2026-01-31T13:54:42.000000Z"
    },
    {
      "id": "5e77952f-be63-42b5-ae99-65dde3520f5f",
      "name": "Ponto de coleta",
      "principal_image": "collection_points/q1U1pWSrUpGdGKvTBH95hYx9l0TDhKZcLGjYb0f5.png",
      "category": "reciclagem",
      "status": "active",
      "address": "Rua campo grande, 244",
      "city": "carapicuiba",
      "state": "SP",
      "lat": null,
      "lng": null,
      "created_by": {
        "name": "John Doe",
        "email": "john.doe@gmail.com"
      },
      "created_at": "2026-01-29T04:08:34.000000Z",
      "updated_at": "2026-01-29T04:08:34.000000Z"
    }
  ],
  "first_page_url": "http://npr.salgadinhos-web.blog/api/collection-points?page=1",
  "from": 1,
  "last_page": 1,
  "last_page_url": "http://npr.salgadinhos-web.blog/api/collection-points?page=1",
  "links": [
    {
      "url": null,
      "label": "&laquo; Anterior",
      "page": null,
      "active": false
    },
    {
      "url": "http://npr.salgadinhos-web.blog/api/collection-points?page=1",
      "label": "1",
      "page": 1,
      "active": true
    },
    {
      "url": null,
      "label": "Próximo &raquo;",
      "page": null,
      "active": false
    }
  ],
  "next_page_url": null,
  "path": "http://npr.salgadinhos-web.blog/api/collection-points",
  "per_page": 15,
  "prev_page_url": null,
  "to": 6,
  "total": 6
}
```


---

### Buscar ponto por UUID

GET `/collection-points/{uuid}`

Headers:

* X-Api-Key: {{apiToken}}
* Authorization: Bearer {{token}}

Path params:

| Param | Tipo   |
| ----- | ------ |
| uuid  | string |

Exemplo:

```
/collection-points/4af8fa99-4ca6-4e4a-bedc-1a408c3b41bb
```

retorno esperado

```json
{
  "data": {
    "id": "4af8fa99-4ca6-4e4a-bedc-1a408c3b41bb",
    "name": "Ponto de coleta",
    "principal_image": "collection_points/l8tMk676UVKMyEoiMVjqPqzZTc8wenxbPA2D5VFb.png",
    "category": "ecologico",
    "status": "active",
    "address": "Rua campo grande",
    "city": "Carapicuiba",
    "state": "SP",
    "lat": null,
    "lng": null,
    "created_by": {
      "name": "João ramajo",
      "email": "joao.ramajo@gmail.com"
    },
    "created_at": "2026-03-28T14:29:06.000000Z",
    "updated_at": "2026-03-28T14:29:06.000000Z",
    "images": []
  }
}
```


---

### Criar ponto de coleta

POST `/collection-points`

Headers:

* X-Api-Key: {{apiToken}}
* Authorization: Bearer {{token}}

Body: multipart/form-data

Campos:

| Campo           | Tipo   | Descrição        |
| --------------- | ------ | ---------------- |
| name            | string | nome do ponto    |
| category        | string | categoria        |
| address         | string | endereço         |
| city            | string | cidade           |
| state           | string | estado           |
| zip_code        | string | CEP              |
| principal_image | file   | imagem principal |

Exemplo:

* name: "Ponto de coleta"
* category: "ecologico"
* city: "Carapicuiba"
* state: "SP"



---

## Headers obrigatórios

Todas as requisições devem conter:

```
X-Api-Key: {apiToken}
```

Requisições autenticadas também devem conter:

```
Authorization: Bearer {access_token}
```

---

## Fluxo de autenticação

1. Registrar usuário (opcional)
2. Fazer login
3. Receber `access_token`
4. Enviar token no header Authorization

---

## Observações importantes

* A API usa autenticação dupla:

  * API Key
  * Bearer Token

* Algumas rotas exigem autenticação (collection-points)

* O endpoint aceita upload de arquivos (multipart)

---

## Pontos de atenção para frontend

* Separar claramente:

  * chamadas públicas (login/register)
  * chamadas autenticadas

* Criar interceptor de axios para:

  * injetar X-Api-Key
  * injetar Bearer Token

* Tratar upload de arquivos separadamente

* Criar mappers caso resposta não esteja padronizada

---

## Sugestão de organização (frontend)

### auth

* login
* register

### collection-points

* listagem
* detalhe
* criação


# Erros


## Erros de validação de formulário

Utilizamos o contrato padrão do laravel para erros de validação de formulario

Exemplo:

{
    "message": "Os dados enviados s\u00e3o inv\u00e1lidos.",
    "errors": {
        "state": [
            "O campo estado deve ser 2 caracteres."
        ],
        "zip_code": [
            "O campo zip code \u00e9 obrigat\u00f3rio."
        ],
        "principal_image": [
            "O campo principal image \u00e9 obrigat\u00f3rio."
        ]
    }
}


```