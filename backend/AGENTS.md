# AGENTS.md — Backend

## Stack
Node.js 24 · Express 5 · Mongoose · Zod 4 · ESM (`import`/`export`, nunca `require`)
Testes: Vitest + Supertest + mongodb-memory-server

## Estrutura
```
src/
├── config/        conexão com banco e configs de bibliotecas
├── models/        schemas Mongoose (1 arquivo por entidade)
├── validators/    schemas Zod por rota (1 arquivo por entidade)
├── middlewares/   middlewares Express (ex.: validateRequest)
├── controllers/   lógica das rotas (1 arquivo por entidade)
├── routes/        rotas por entidade + index.js que registra todas
├── seeds/         dados de exemplo
├── app.js         configuração global do Express
└── index.js       inicialização (banco + servidor)
scripts/seed.js    popula o banco do MONGO_URI
tests/             testes de integração (1 arquivo por entidade)
```

## Fluxo para uma nova entidade ou rota
model → validator → controller → `routes/<Entity>Routes.js` → registrar em `routes/index.js` → testes

## Regras
- Toda rota que recebe body, params ou query tem um validator Zod aplicado via `validateRequest`.
- Valores validados ficam em `req.validated` (`params`, `query`, `body`). No Express 5, `req.query` é somente leitura: leia filtros de `req.validated.query`.
- Controllers: funções nomeadas exportadas (`export async function create(req, res)`) com `try/catch`.
- Status HTTP: 200 (GET/PUT/DELETE) · 201 (POST) · 400 (validação) · 404 (não encontrado) · 409 (conflito/limite) · 500 (erro inesperado).
- Formato de erro: `{ "message": "texto em português" }`.
- Funções como declaração (`function nome() {}`), nunca `const nome = () => {}` — o lint cobra.
- Toda rota nova ou alterada ganha testes em `tests/`.
- Sem `MONGO_URI`, o servidor usa banco em memória com seed automático (os dados somem ao reiniciar).

## Arquivos de referência (copie o padrão)
- Model: `src/models/TodoModel.js`
- Validator: `src/validators/TodoValidator.js`
- Controller: `src/controllers/TodoController.js`
- Rotas: `src/routes/TodoRoutes.js`
- Testes: `tests/todos.test.js`

## Comandos
`npm run dev` · `npm test` · `npm run lint` · `npm run format:check` · `npm run seed`
