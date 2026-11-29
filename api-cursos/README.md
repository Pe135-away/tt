# API de Cursos — READ (Express + SQLite3)

API RESTful em ES Modules, arquitetura em camadas.

## Estrutura

```
src/
├─ config/database.js          # conexão SQLite3 + criação da tabela curso
├─ repository/cursoRepository.js  # SQL
├─ service/cursoService.js        # regras de negócio
├─ controller/cursoController.js  # req/res e status codes
├─ route/cursoRoute.js            # rotas
└─ server.js                      # app Express
scripts/seed.js                   # dados de exemplo
```

Fluxo: `route → controller → service → repository → banco`.

## Como rodar

```bash
npm install
npm run seed     # insere cursos de exemplo (opcional)
npm start
```

## Endpoint

| Método | Rota | Resposta |
| --- | --- | --- |
| GET | `/cursos` | `200` com a lista de cursos (`[]` se vazio); `500` em erro interno |

Exemplo de resposta:

```json
[
  { "id_curso": 1, "nome": "Administração", "area": "Gestão", "nivel": "Graduação", "modalidade": "EAD" }
]
```
