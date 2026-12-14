# AGENTS.md — Regras gerais

Este arquivo é lido automaticamente por agentes de IA e vale para todo o repositório.
Regras específicas: [`frontend/AGENTS.md`](frontend/AGENTS.md) e [`backend/AGENTS.md`](backend/AGENTS.md).

## O projeto
Lista de tarefas educacional, em monorepo:
- `frontend/` — React + Vite
- `backend/` — Express + MongoDB
- `docs/PROJECT.md` — contexto do produto (perfis, entidades, glossário, fora de escopo)

## Fonte da verdade
- O **código atual e os testes** são a verdade sobre o comportamento do sistema. Leia o código antes de assumir como algo funciona.
- `docs/specs/` é um **registro histórico**: cada spec descreve uma mudança no momento em que foi feita e pode estar desatualizada. Só leia uma spec quando a tarefa apontar para ela.
- Nunca edite uma spec com `Status: Concluído`. Mudança de comportamento gera uma **nova** spec ("Altera o comportamento de: NNN").

## Idioma
- Código, nomes de arquivos, branches e commits: **inglês**.
- Textos de interface, mensagens de erro da API e documentação: **português**.

## Git
- Branch: UpperCamelCase com o nome da tarefa (ex.: `TodosFilters`).
- Commits: `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:` + breve explicação.

## Fluxo SDD

### Fase 1 — Planejar e especificar (sem código)
1. Leia `docs/PROJECT.md`, o card da tarefa e o código relacionado.
2. Liste perguntas **numeradas** sobre tudo que for ambíguo e **pare**. Espere as respostas.
3. Quando pedirem a spec, crie `docs/specs/NNN-nome-da-feature.md` seguindo `docs/templates/spec.md`, com `Status: Rascunho`.
4. **Nunca crie ou edite arquivos de código nesta fase.**

### Fase 2 — Implementar (somente com `Status: Aprovado`)
1. Siga a spec tarefa por tarefa e marque o checklist.
2. Se a spec estiver errada ou incompleta, **pare e avise**. Não improvise.
3. Antes de terminar, rode nas pastas alteradas: `npm run lint`, `npm run format:check` e `npm test` (backend).
4. Preencha "Notas de implementação" na spec se algo mudou em relação ao plano.

### Ao terminar uma tarefa, avise se é preciso atualizar
- `AGENTS.md` → surgiu um padrão ou biblioteca nova
- `docs/PROJECT.md` → surgiu uma entidade, perfil ou mudança de escopo
- `README.md` → mudou o setup (variável de ambiente, comando, serviço)

## Nunca
- Adicionar dependências sem aprovação.
- Commitar `.env` ou segredos.
- Desligar regras de lint ou pular testes para "fazer passar".
