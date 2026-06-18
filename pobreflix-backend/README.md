# 🎬 MovieVault — Backend API

API REST para gerenciamento de coleção de filmes, desenvolvida com **Node.js**, **Express** e **SQLite**.

## Tecnologias

- Node.js
- Express 4
- better-sqlite3 (banco de dados local, sem configuração extra)
- CORS

## Estrutura do Projeto

```
movievault-backend/
├── src/
│   ├── database/
│   │   └── db.js            # Conexão e criação do banco SQLite
│   ├── models/
│   │   └── MovieModel.js    # Queries SQL (CRUD)
│   ├── controllers/
│   │   └── MovieController.js  # Lógica de negócio e validações
│   ├── routes/
│   │   └── movieRoutes.js   # Definição das rotas REST
│   └── server.js            # Entry point da aplicação
├── package.json
└── README.md
```

## Instalação e Execução

### Pré-requisitos

- Node.js 18+ instalado

### Passos

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/movievault-backend.git
cd pobreflix-backend

# 2. Instale as dependências
npm install

# 3. Inicie o servidor em modo desenvolvimento
npm run dev

# Ou em produção
npm start
```

O servidor sobe em `http://localhost:3000`.

O banco de dados `movievault.db` é criado automaticamente na primeira execução.

## Endpoints

| Método | Rota            | Descrição                  |
|--------|-----------------|----------------------------|
| GET    | /               | Health check               |
| GET    | /movies         | Listar todos os filmes     |
| GET    | /movies/:id     | Buscar um filme pelo ID    |
| POST   | /movies         | Cadastrar novo filme       |
| PUT    | /movies/:id     | Atualizar filme existente  |
| DELETE | /movies/:id     | Remover filme              |

## Exemplo de Payload (POST / PUT)

```json
{
  "title": "Interestelar",
  "director": "Christopher Nolan",
  "genre": "Ficção Científica",
  "year": 2014,
  "rating": 9.5,
  "watched": true,
  "synopsis": "Um grupo de astronautas viaja por um buraco de minhoca em busca de um novo lar para a humanidade."
}
```

## Campos

| Campo     | Tipo    | Obrigatório | Descrição                     |
|-----------|---------|-------------|-------------------------------|
| title     | string  | ✅           | Título do filme               |
| director  | string  | ✅           | Nome do diretor               |
| genre     | string  | ✅           | Gênero (ex: Ação, Drama)      |
| year      | integer | ✅           | Ano de lançamento             |
| rating    | float   | ❌           | Nota de 0 a 10                |
| watched   | boolean | ❌           | Se já foi assistido           |
| synopsis  | string  | ❌           | Sinopse do filme              |
