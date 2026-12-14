**Título:** [Feature] Filtros de tarefas

<!--
Card propositalmente "aberto": ele dá a direção, mas deixa detalhes para a fase de perguntas
(/grill-me). Perguntas esperadas: E ou OU entre filtros? Tipo com seleção única ou múltipla?
Qual fuso define o "dia"? As pontas do intervalo são inclusivas? Intervalo inválido → 400?
Filtros na URL? O que mostrar quando nada for encontrado?
Apague este comentário antes de criar a issue.
-->

## Contexto e objetivo (PO)
**História:** Como visitante, quero filtrar minhas tarefas para encontrar rapidamente o que preciso.

## Critérios de aceite (PO)
- [ ] Filtrar por status: todas, pendentes, concluídas
- [ ] Filtrar por tipo
- [ ] Filtrar por data de criação: antes de, depois de, entre e em um dia exato
- [ ] Os filtros podem ser combinados

## Direcionamento técnico (Dev Líder)
- **Escopo IN:** status, tipo e data de criação.
- **Escopo OUT:** busca por texto, ordenação customizada, paginação.
- **Entidades / áreas afetadas:** `GET /todos` e página Todos.
- **Arquivos de referência:** padrão da entidade Todo (validator, controller, hooks, página).
- **Pontos de atenção:** filtrar no servidor via query params validados com Zod. Para datas, preferir um único intervalo com início e fim opcionais em vez de vários operadores.
- **Execução:** [x] Full-stack (1 dev) · [ ] Dividida back/front

## Spec
- [ ] Spec criada em `docs/specs/` e aprovada antes da implementação
