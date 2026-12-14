# AGENTS.md — Frontend

## Stack (não troque sem aprovação)
React + Vite · Ant Design (única lib de UI) · styled-components · TanStack Query v5 · axios · React Icons · React Toastify

## Estrutura
```
src/
├── components/
│   ├── common/      reutilizáveis em todo o sistema
│   ├── features/    específicos de um domínio
│   └── index.js     exporta todos os componentes
├── constants/       valores fixos compartilhados (ex.: tipos de tarefa)
├── hooks/query/     hooks React Query (1 arquivo por entidade)
├── pages/           páginas (+ componentes usados só nelas) e index.js
├── services/api/    api.js (instância axios) + 1 arquivo por entidade
├── styles/          styleVariables.js e estilos globais
├── AppProvider.jsx  providers (tema Antd, React Query, toasts) — rotas entrariam aqui
└── main.jsx
```

## Regras
- Todo componente tem sua pasta com `NomeComponente.jsx` + `Styles.js` e é exportado no `index.js` correspondente.
- Componentes usados só em uma página ficam na pasta da página e usam o `Styles.js` dela.
- Pastas/arquivos de componentes: UpperCamelCase. Demais: lowerCamelCase.
- Funções como declaração (`function nome() {}`), nunca `const nome = () => {}` — o lint cobra.
- Cores, fontes e breakpoints só via `styles/styleVariables.js`. Layout com flex/grid, não com margens.
- Chamadas HTTP só em `services/api/`; componentes usam apenas os hooks de `hooks/query/`.
- TanStack Query v5: `useQuery` **não** aceita `onSuccess`/`onError`; use `isLoading`, `isError` e `error`.
- Mutations invalidam a queryKey da entidade dentro do próprio hook.
- Feedback ao usuário com `toast.success` / `toast.error` (React Toastify).
- Formulários: `Form` do Antd com `rules` nesta demo. Em projetos reais da CPE: React Hook Form + Zod.

## Arquivos de referência (copie o padrão)
- Página: `src/pages/Todos/Todos.jsx`
- Componente de página: `src/pages/Todos/TodoItem.jsx`
- Componente reutilizável: `src/components/common/TypeTag/TypeTag.jsx`
- Componente de feature: `src/components/features/TodoFormModal/TodoFormModal.jsx`
- Hooks: `src/hooks/query/todos.js`
- Service: `src/services/api/todos.js`

## Comandos
`npm run dev` · `npm run build` · `npm run lint` · `npm run format:check`
