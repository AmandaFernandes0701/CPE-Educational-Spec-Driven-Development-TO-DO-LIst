# Tarefas CPE — exemplo educacional de SDD com IA

> Um projeto **propositalmente simples** (uma lista de tarefas) para ensinar **como** desenvolver com
> **Spec-Driven Development (SDD)** e IA na CPE. O código é o de menos: o que importa são os
> **arquivos que guiam o time e a IA** e o **ciclo de trabalho**.

---

## 🎯 Objetivo deste projeto

Mostrar, em um exemplo pequeno e completo:

1. **Como organizar um repositório** (monorepo com frontend + backend) para trabalhar bem com IA.
2. **Quais documentos existem**, para que serve cada um e **quando** atualizar.
3. **Como uma feature nasce**: card → spec → aprovação → código → revisão.

Não é um produto real nem um template perfeito — é um exemplo para **estudar e copiar o padrão**.

---

## 🧭 O ciclo de desenvolvimento (SDD)

```
PO levanta requisitos
   → Dev Líder escreve o card (issue) com direcionamento técnico
      → Dev + IA discutem e escrevem a spec (nenhum código ainda)
         → Dev Líder revisa e aprova a spec
            → Dev + IA implementam seguindo a spec
               → CI + revisão do Dev Líder → merge
```

| Etapa | Quem | Onde acontece |
| --- | --- | --- |
| 1. Requisitos | PO | Issue no GitHub (seção do PO) |
| 2. Direcionamento técnico | Dev Líder | Mesma issue (seção do Dev Líder) — modelo em `.github/ISSUE_TEMPLATE/feature.md` |
| 3. Perguntas e spec | Dev + IA | `docs/specs/NNN-nome.md` (modelo em `docs/templates/spec.md`), em um PR rascunho só com a spec |
| 4. Aprovação | Dev Líder | Comentários no PR; a spec passa para `Status: Aprovado` |
| 5. Implementação | Dev + IA | Código e testes no mesmo PR |
| 6. Revisão e merge | Dev Líder + CI | PR (checklist em `.github/pull_request_template.md`) |

**Por que aprovar a spec antes do código?** Revisar 80 linhas de texto leva 5 minutos. Revisar 800
linhas de código gerado por IA na direção errada leva horas.

---

## 📚 Como ler este repositório (ordem sugerida)

1. **Este README** — visão geral e mapa dos arquivos.
2. **[`AGENTS.md`](AGENTS.md)** — regras para IA e devs e o fluxo SDD passo a passo.
3. **[`docs/PROJECT.md`](docs/PROJECT.md)** — o "negócio": perfis, entidades, glossário, fora de escopo.
4. **[`docs/templates/spec.md`](docs/templates/spec.md)** — o formato de toda spec.
5. **[`docs/specs/001-todos-crud.md`](docs/specs/001-todos-crud.md)** — uma spec real, já concluída.
6. **[`backend/AGENTS.md`](backend/AGENTS.md)** e **[`frontend/AGENTS.md`](frontend/AGENTS.md)** — padrões de cada lado.
7. **O código da feature 001** — compare com a seção "Plano técnico" da spec: cada arquivo listado lá existe aqui.
8. **[`backend/tests/todos.test.js`](backend/tests/todos.test.js)** — compare com a seção "Como testar" da spec.
9. **[`.github/`](.github)** — como o processo é reforçado no GitHub (templates e CI).

> 💡 Rode `git log --oneline --graph --all` para ver a trilha da feature 001:
> spec em rascunho → spec revisada e aprovada → código → testes → spec concluída.

---

## 🗂️ Para que serve cada arquivo

### Documentos permanentes (poucos e raramente mudam)

| Arquivo | Para quem | Para que serve | Quando atualizar |
| --- | --- | --- | --- |
| `README.md` | Humanos | Visão geral, como rodar, como ler o projeto | Mudou o setup ou a estrutura |
| `AGENTS.md` | IA + devs | Regras gerais e fluxo SDD. **Lido automaticamente** pelos agentes de IA | Mudou o processo |
| `backend/AGENTS.md` | IA + devs | Padrões do backend + arquivos de referência | Padrão ou biblioteca nova no back |
| `frontend/AGENTS.md` | IA + devs | Padrões do frontend + arquivos de referência | Padrão ou biblioteca nova no front |
| `docs/PROJECT.md` | IA + todos | Contexto do produto: perfis, entidades, glossário | Nova entidade, perfil ou mudança de escopo |

**README vs AGENTS.md:** o README responde *"o que é isso e como eu rodo?"* (para pessoas). O AGENTS.md
responde *"como eu escrevo código corretamente aqui?"* (para a IA — e para devs que querem conferir as regras).

### Documentos por feature (registro histórico)

| Arquivo | Para quem | Para que serve | Quando atualizar |
| --- | --- | --- | --- |
| `docs/templates/spec.md` | Dev + IA | Modelo que toda spec segue | Quando o time melhorar o formato |
| `docs/specs/NNN-*.md` | Dev + IA + Dev Líder | Plano de **uma** mudança: regras, contrato de API, arquivos, tarefas e testes | **Nunca depois do merge** |

### Processo no GitHub

| Arquivo | Para que serve |
| --- | --- |
| `.github/ISSUE_TEMPLATE/feature.md` | Modelo de card: seção do PO (o quê e por quê) + seção do Dev Líder (direção técnica) |
| `.github/pull_request_template.md` | Checklist do PR, incluindo as 3 perguntas "precisa atualizar algum doc?" |
| `.github/workflows/ci.yml` | Roda lint, formatação, testes e build em todo PR — o padrão é cobrado automaticamente |

### Configuração

| Arquivo | Para que serve |
| --- | --- |
| `.prettierrc` | Formatação padrão da CPE (vale para front e back) |
| `.nvmrc` | Versão do Node.js usada no projeto e no CI |
| `.gitignore` | O que não vai para o Git (principalmente `.env`) |
| `*/eslint.config.js` | Regras de lint — inclui a regra da CPE "funções como declaração" |
| `*/.env.example` | Variáveis de ambiente necessárias (copie para `.env`) |
| `backend/vitest.config.js` | Configuração dos testes |
| `frontend/vite.config.js` | Configuração do Vite (servidor de desenvolvimento e build) |

### Código da feature 001

```
backend/
├── src/index.js                       inicia o banco e o servidor
├── src/app.js                         configura o Express (JSON, CORS, rotas, 404)
├── src/config/database.js             conecta ao MongoDB (ou a um banco em memória)
├── src/models/TodoModel.js            formato da tarefa no banco
├── src/middlewares/validateRequest.js aplica as validações Zod em qualquer rota
├── src/validators/TodoValidator.js    regras de entrada de cada rota de tarefas
├── src/controllers/TodoController.js  o que cada rota faz
├── src/routes/                        liga URLs aos controllers
├── src/seeds/seedTodos.js             dados de exemplo
├── scripts/seed.js                    popula um banco real com os dados de exemplo
└── tests/                             testes de integração (rota + banco)

frontend/src/
├── main.jsx                           ponto de entrada
├── AppProvider.jsx                    providers: tema do Antd, React Query, toasts
├── services/api/                      chamadas HTTP (axios)
├── hooks/query/                       hooks React Query (cache, loading, erros)
├── constants/todos.js                 tipos de tarefa e limite
├── components/common/TypeTag/         etiqueta colorida reutilizável
├── components/features/TodoFormModal/ modal de criar/editar tarefa
├── pages/Todos/                       a página e os pedaços usados só nela
└── styles/                            cores, fontes, breakpoints e estilos globais
```

**O caminho de uma ação** (ex.: marcar uma tarefa como concluída):

```
clique no checkbox (TodoItem.jsx)
  → hook useUpdateTodo (hooks/query/todos.js)
    → updateTodo (services/api/todos.js) → PUT /todos/:id
      → TodoRoutes.js → TodoValidator.update → TodoController.update → TodoModel → MongoDB
    ← resposta → React Query atualiza a lista → a tela muda
```

---

## ⚖️ Fonte da verdade (a regra mais importante)

- **Código + testes** = a verdade sobre o sistema **hoje**.
- **Specs** = registro histórico, como atas de reunião. Ninguém reescreve atas antigas: se o
  comportamento mudar, cria-se uma **nova** spec ("Altera o comportamento de: 001").
- Só **3 documentos** são atualizados, e só quando algo específico acontece:
  - `AGENTS.md` → surgiu um padrão ou biblioteca nova
  - `docs/PROJECT.md` → surgiu uma entidade, um perfil ou mudou o escopo
  - `README.md` → mudou o setup

> Neste exemplo as specs ficam em `docs/specs/` para você estudar. Em projetos reais, o time pode
> preferir removê-las antes do merge (elas continuam no PR) ou guardá-las em um Drive compartilhado da
> CPE. O importante é que **a IA nunca trate uma spec antiga como verdade atual**.

---

## 🤖 Como usar com IA

Agentes como Antigravity, Cursor, GitHub Copilot e Codex leem o `AGENTS.md` **sozinhos** no início de
cada conversa. Por isso os prompts podem ser curtos:

**Fase 1 — planejar (sem código):**

```text
Vamos planejar a tarefa abaixo seguindo o fluxo SDD do AGENTS.md. Não escreva código.
<cole o texto do card>
```

Responda às perguntas da IA e, quando estiver tudo decidido:

```text
Crie a spec em docs/specs/NNN-nome.md seguindo @docs/templates/spec.md.
```

**Fase 2 — implementar (só depois da spec aprovada):**

```text
Implemente @docs/specs/NNN-nome.md tarefa por tarefa.
```

> 💡 A spec aprovada é o melhor "resumo" para começar uma conversa nova com a IA: ela já contém as
> decisões, os arquivos e os testes. Menos contexto repetido = menos tokens gastos.

---

## 🚀 Como rodar

**Pré-requisitos:** Node.js 24 (veja `.nvmrc`) e Git. MongoDB é **opcional**: sem `MONGO_URI`, o
backend sobe com um banco em memória já populado com tarefas de exemplo.

Use dois terminais:

```bash
# Terminal 1 — backend (http://localhost:8000)
cd backend
cp .env.example .env
npm install
npm run dev
```

```bash
# Terminal 2 — frontend (http://localhost:5173)
cd frontend
cp .env.example .env
npm install
npm run dev
```

> Na primeira execução, o backend baixa o binário do MongoDB para o banco em memória (~100 MB).

### Scripts

| Pasta | Comando | O que faz |
| --- | --- | --- |
| backend | `npm run dev` | Servidor com recarregamento automático |
| backend | `npm test` | Testes de integração |
| backend | `npm run seed` | Recria os dados de exemplo no banco do `MONGO_URI` |
| frontend | `npm run build` | Build de produção |
| ambos | `npm run lint` | ESLint |
| ambos | `npm run format` / `npm run format:check` | Prettier (corrigir / conferir) |

---

## 🏋️ Exercício

Implemente **filtros de tarefas** (por status, tipo e data de criação) seguindo o ciclo completo:

1. Leia o card da feature (issue #2 no GitHub).
2. Peça à IA para planejar com você — ela deve fazer perguntas antes de qualquer código.
3. Gere a spec `docs/specs/002-todos-filters.md` a partir do template.
4. Peça a revisão do Dev Líder e só então implemente.
5. Confira: os testes novos passam? Alguma das 3 perguntas do PR exige atualizar um doc?

---

## 🧱 Stack

- **Frontend:** React + Vite, Ant Design, styled-components, TanStack Query, axios, React Icons, React Toastify
- **Backend:** Node.js + Express 5, Mongoose (MongoDB), Zod
- **Testes:** Vitest + Supertest + mongodb-memory-server

## 📄 Licença

MIT — veja [`LICENSE`](LICENSE).
