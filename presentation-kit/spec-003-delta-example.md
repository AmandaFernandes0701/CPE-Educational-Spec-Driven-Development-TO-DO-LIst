# [003] Pendentes primeiro

> Registro histórico de DD/MM/AAAA. Pode estar desatualizado — a verdade é o código e os testes.

- **Card:** #3
- **Dev(s):** @dev
- **Status:** Rascunho
- **Data:** DD/MM/AAAA
- **Depende de:** 001
- **Altera o comportamento de:** 001 (ordenação da lista)

## 1. Objetivo e regras de negócio
- Tarefas pendentes aparecem antes das concluídas; dentro de cada grupo, da mais recente para a mais antiga.
- Motivo: após o uso, o cliente pediu que as concluídas não ocupassem o topo da lista.

## 2. Contrato de API
### `GET /todos`
- Mesma resposta da 001; muda apenas a ordem: `done` crescente, depois `createdAt` decrescente.

## 3. Plano técnico
### Backend
- `src/controllers/TodoController.js` — `getAll`: `sort({ done: 1, createdAt: -1, _id: -1 })`
- `tests/todos.test.js` — atualizar o teste de ordenação
### Frontend
- Nenhuma mudança.

## 4. Tarefas
- [ ] (back) Alterar a ordenação
- [ ] (back) Atualizar o teste de ordenação

## 5. Como testar
### Testes automatizados
- [ ] Pendentes antes das concluídas; mais recentes primeiro dentro de cada grupo
### Verificação manual
- [ ] Concluir uma tarefa a move para o grupo de concluídas

## 6. Notas de implementação
(Preencher antes do merge.)

---

> **Para a apresentação:** a spec 001 continua dizendo "mais recente primeiro" — e está certo assim.
> Ela registra o que foi decidido em 14/12. Depois do merge da 003, a verdade estará no código e no
> teste atualizado, não na 001. Não editamos a 001: escrevemos uma spec nova e pequena.
