**Título do PR:** feat: CRUD de tarefas

**Descrição do PR** (cole no GitHub):

```markdown
## Spec
`docs/specs/001-todos-crud.md`

Closes #1

## Tipo
- [ ] Spec (rascunho para aprovação — ainda sem código)
- [x] Implementação (spec aprovada)
- [ ] Correção / ajuste pequeno (sem spec)

## O que foi feito
- Backend: model, validação (Zod), controller, rotas, seed e testes de integração
- Frontend: lista, modal de criar/editar, concluir e excluir com confirmação

## Checklist
- [x] CI verde (lint, formatação, testes, build)
- [x] Tarefas da spec marcadas
- [x] "Notas de implementação" preenchidas
- [x] Nenhum `.env` ou segredo commitado

## Precisa atualizar algum doc permanente?
- [x] Padrão ou biblioteca nova → `AGENTS.md` (os arquivos da primeira entidade viraram referência)
- [ ] Entidade, perfil ou escopo novo → `docs/PROJECT.md`
- [ ] Setup novo (env, comando, serviço) → `README.md`
```

> Enquanto o PR estiver em rascunho (só a spec), marque "Spec (rascunho para aprovação)" no lugar de
> "Implementação" e atualize quando enviar o código.

---

## Comentário do Dev Líder na spec (fase de rascunho)

Comente na linha "Lista ordenada da mais recente para a mais antiga." do arquivo `docs/specs/001-todos-crud.md`:

> Como o app ficará público na apresentação, precisamos de um limite de tarefas para evitar abuso.
> Sugiro 50, retornando 409. Pode incluir nas regras, no contrato e nos testes?

## Resposta do dev (depois de enviar a spec revisada)

> Feito! Adicionei o limite nas regras, no contrato (409) e na lista de testes. Status alterado para Aprovado.
