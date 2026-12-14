# [002] Filtros de tarefas

> Registro histórico de DD/MM/AAAA. Pode estar desatualizado — a verdade é o código e os testes.

- **Card:** #2
- **Dev(s):** @dev
- **Status:** Aprovado
- **Data:** DD/MM/AAAA
- **Depende de:** 001
- **Altera o comportamento de:** 001 (`GET /todos` passa a aceitar filtros)

## 1. Objetivo e regras de negócio
- Filtrar a lista por status, tipo e intervalo de data de criação.

**Decisões (respondidas na fase de perguntas)**
1. Filtros combinados com **E** (AND).
2. Tipo: seleção **única** (vazio = todos).
3. Data: um intervalo com início e fim opcionais (só início = depois de; só fim = antes de; ambos = entre; mesmo dia nos dois = dia exato). As duas pontas são **inclusivas**.
4. "Dia" é o dia **no fuso do navegador**: o frontend converte o início para 00:00:00.000 e o fim para 23:59:59.999 locais e envia em ISO 8601. O backend só compara instantes.
5. Início depois do fim → **400**.
6. Os filtros não ficam na URL (fora de escopo).
7. Sem resultados → mensagem "Nenhuma tarefa encontrada com esses filtros" e botão "Limpar filtros".
8. Sem filtros, o comportamento é igual ao da 001.

## 2. Contrato de API
### `GET /todos?status=&type=&createdFrom=&createdTo=`
| Parâmetro | Valores | Padrão |
| --- | --- | --- |
| `status` | `all`, `pending`, `done` | `all` |
| `type` | `work`, `personal`, `study` | (todos) |
| `createdFrom` | data ISO 8601 | — |
| `createdTo` | data ISO 8601 | — |

- 200: lista filtrada, da mais recente para a mais antiga
- 400: `"Status inválido"`, `"Tipo inválido. Use: work, personal ou study"`, `"Data inválida"`, `"A data inicial deve ser anterior ou igual à data final"`

## 3. Plano técnico
### Backend
- `src/validators/TodoValidator.js` — novo `getAll` (schema de query com `z.coerce.date()` e `refine` início ≤ fim)
- `src/routes/TodoRoutes.js` — aplicar `TodoValidator.getAll` no GET
- `src/controllers/TodoController.js` — `getAll` monta o filtro a partir de `req.validated.query`
- `tests/todos.test.js` — casos novos

### Frontend
- `src/services/api/todos.js` — `getTodos(filters)` envia apenas os parâmetros preenchidos
- `src/hooks/query/todos.js` — `useGetTodos(filters)` com `queryKey: ["todos", filters]`
- `src/pages/Todos/TodoFilters.jsx` (novo) — `Segmented` (status), `Select` com `allowClear` (tipo) e `DatePicker.RangePicker` com `allowEmpty={[true, true]}` (datas)
- `src/pages/Todos/Todos.jsx` — estado dos filtros e estado vazio com "Limpar filtros"

## 4. Tarefas
- [ ] (back) Validator de query e rota
- [ ] (back) Filtro no controller
- [ ] (back) Testes dos filtros
- [ ] (front) Service e hook com filtros
- [ ] (front) Componente TodoFilters
- [ ] (front) Integração na página e estado vazio

## 5. Como testar
### Testes automatizados
- [ ] Sem filtros retorna tudo (igual à 001)
- [ ] `status=pending` e `status=done`
- [ ] `type=study`
- [ ] Só `createdFrom`, só `createdTo` e ambos (pontas inclusivas)
- [ ] Combinação de status, tipo e datas (AND)
- [ ] 400: status inválido, tipo inválido, data inválida, início depois do fim

### Verificação manual
- [ ] Cada filtro isolado e combinados
- [ ] Mesmo dia no início e no fim mostra só as tarefas daquele dia
- [ ] Filtro sem resultados mostra a mensagem e "Limpar filtros"

## 6. Notas de implementação
(Preencher antes do merge.)
