# [001] CRUD de tarefas

> Registro histórico de 14/12/2026. Pode estar desatualizado — a verdade é o código e os testes.

- **Card:** #1
- **Dev(s):** @dev
- **Status:** Concluído
- **Data:** 14/12/2026
- **Depende de:** —
- **Altera o comportamento de:** —

## 1. Objetivo e regras de negócio
- Permitir criar, listar, editar, concluir e excluir tarefas.
- Cada tarefa tem título, tipo (`work`, `personal`, `study`) e status (pendente ou concluída).

**Regras**
- Título obrigatório, de 1 a 120 caracteres, sem espaços nas pontas.
- Tipo obrigatório, um dos três valores.
- Toda tarefa nasce pendente (`done: false`), mesmo que o cliente envie `done`.
- Lista ordenada da mais recente para a mais antiga.
- Máximo de 50 tarefas; ao atingir o limite, a criação retorna 409.
- Exclusão definitiva (hard delete), com confirmação na interface.
- Editar e concluir usam a mesma rota (`PUT`), enviando só os campos alterados.

## 2. Contrato de API
Base local: `http://localhost:8000`

### `GET /todos`
- 200: `[{ "_id", "title", "type", "done", "createdAt", "updatedAt" }]`

### `POST /todos`
- Body: `{ "title": "string", "type": "work" | "personal" | "study" }`
- 201: tarefa criada
- 400: `{ "message": "O título é obrigatório" }` (ou outra mensagem de validação)
- 409: `{ "message": "Limite de 50 tarefas atingido. Exclua alguma para criar outra." }`

### `PUT /todos/:id`
- Body (ao menos um campo): `{ "title"?, "type"?, "done"?: boolean }`
- 200: tarefa atualizada
- 400: ID inválido, body vazio ou campo inválido
- 404: `{ "message": "Tarefa não encontrada" }`

### `DELETE /todos/:id`
- 200: `{ "message": "Tarefa excluída com sucesso" }`
- 400: ID inválido · 404: tarefa não encontrada

## 3. Plano técnico
### Backend
- `src/models/TodoModel.js` — schema, `TODO_TYPES` e `MAX_TODOS`
- `src/middlewares/validateRequest.js` — aplica schemas Zod a params, query e body
- `src/validators/TodoValidator.js` — `create`, `update`, `destroy`
- `src/controllers/TodoController.js` — `getAll`, `create`, `update`, `destroy`
- `src/routes/TodoRoutes.js` + registro em `src/routes/index.js`
- `src/seeds/seedTodos.js` + `scripts/seed.js` — 12 tarefas de exemplo (tipos e datas variados)
- `tests/todos.test.js`

### Frontend
- `src/services/api/api.js` e `src/services/api/todos.js`
- `src/hooks/query/todos.js` — `useGetTodos`, `useCreateTodo`, `useUpdateTodo`, `useDeleteTodo`
- `src/constants/todos.js` — tipos de tarefa e limite
- `src/components/common/TypeTag/` — etiqueta colorida do tipo
- `src/components/features/TodoFormModal/` — modal de criar/editar
- `src/pages/Todos/` — `Todos.jsx`, `TodoItem.jsx`, `Styles.js`

## 4. Tarefas
- [x] (back) Model, middleware de validação e validator
- [x] (back) Controller e rotas
- [x] (back) Testes de integração
- [x] (back) Seed de dados de exemplo
- [x] (front) Service e hooks React Query
- [x] (front) Página com lista e estados de carregamento, vazio e erro
- [x] (front) Modal de criar/editar, checkbox de concluir, exclusão com confirmação

## 5. Como testar
### Testes automatizados (`backend/tests/todos.test.js`)
- [x] GET: lista vazia; ordem da mais recente para a mais antiga
- [x] POST: cria pendente (201); remove espaços; ignora `done`; 400 sem título, só espaços, > 120 caracteres, tipo inválido; 409 no limite
- [x] PUT: edita título; conclui; 400 body vazio, ID inválido, `done` inválido; 404 inexistente
- [x] DELETE: exclui (200); 400 ID inválido; 404 inexistente
- [x] Rota desconhecida retorna 404

### Verificação manual
- [x] Criar tarefa → aparece no topo
- [x] Editar título e tipo pelo modal
- [x] Marcar e desmarcar como concluída (título riscado)
- [x] Excluir com confirmação
- [x] Lista vazia mostra mensagem; erro da API mostra toast

## 6. Notas de implementação
- O limite de 50 tarefas entrou após a revisão da spec (o app será público).
- A validação usa um middleware próprio (`validateRequest`) em vez de `zod-express-middleware`, para não depender de uma biblioteca desatualizada e funcionar com Express 5 (onde `req.query` é somente leitura).
- Os arquivos da entidade Todo foram listados como referência em `backend/AGENTS.md` e `frontend/AGENTS.md` (primeira entidade do projeto).
