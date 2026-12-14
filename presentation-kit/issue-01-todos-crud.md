**Título:** [Feature] CRUD de tarefas

## Contexto e objetivo (PO)
**História:** Como visitante, quero criar, editar, concluir e excluir tarefas para organizar meu dia.
**Referências:** —

## Critérios de aceite (PO)
- [ ] Criar tarefa com título e tipo (Trabalho, Pessoal, Estudo)
- [ ] Ver a lista com as mais recentes primeiro
- [ ] Editar título e tipo
- [ ] Marcar e desmarcar como concluída
- [ ] Excluir, com confirmação

## Direcionamento técnico (Dev Líder)
- **Escopo IN:** CRUD completo da entidade Todo, com campo `type` (enum `work`, `personal`, `study`).
- **Escopo OUT:** login, filtros, prazos.
- **Entidades / áreas afetadas:** Todo (nova) — back e front.
- **Arquivos de referência:** padrão do guia da CPE (Notion). Esta será a primeira entidade e virará referência.
- **Pontos de atenção:** validar todas as entradas com Zod; atenção à compatibilidade com Express 5.
- **Execução:** [x] Full-stack (1 dev) · [ ] Dividida back/front

## Spec
- [ ] Spec criada em `docs/specs/` e aprovada antes da implementação
