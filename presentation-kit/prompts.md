# Prompts da apresentação

> Confirme na primeira passagem que /grill-me, /btw, /plan, /handoff e /insights existem na versão
> que você vai usar. Se algum não existir, use o prompt em texto equivalente.

## Fase 1 — ao vivo (issue #2)

```text
/grill-me Vamos planejar a tarefa abaixo seguindo o fluxo SDD do AGENTS.md. Não escreva código.

<colar o texto da issue #2>
```

Durante as perguntas (exemplo de pergunta paralela, sem desviar a conversa):

```text
/btw qual componente do Antd serve para intervalo de datas com pontas opcionais?
```

Quando as decisões estiverem fechadas:

```text
Crie a spec em docs/specs/002-todos-filters.md seguindo @docs/templates/spec.md, com as decisões que tomamos.
```

Aprovação simulada: revisar a spec, ajustar uma linha e mudar para `Status: Aprovado`.

**Plano B:** se a fase ao vivo travar, troque para a branch `demo-spec-002` (spec pronta).

## Fase 2 — apenas explicada

- `/handoff` — resumir antes de começar uma nova sessão. Aqui, **a spec aprovada já é o handoff**.
- Nova sessão:
  ```text
  /plan Implemente @docs/specs/002-todos-filters.md tarefa por tarefa.
  ```
- `/insights` — ao final da sessão, ver onde dá para economizar tokens.

## Quem responde cada pergunta (fale em voz alta)

| Pergunta provável da IA | Quem decide |
| --- | --- |
| E ou OU entre filtros? | PO |
| Tipo com seleção única ou múltipla? | PO |
| Qual fuso define o "dia"? As pontas são inclusivas? | PO + Dev Líder |
| Intervalo inválido → 400 ou inverter as datas? | Dev Líder |
| Filtros na URL? | Dev Líder (fora de escopo) |
| O que mostrar quando nada for encontrado? | PO |
