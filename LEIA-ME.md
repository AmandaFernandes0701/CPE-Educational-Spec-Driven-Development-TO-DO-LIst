# cpe_educational_sdd_project

Material do projeto educacional de **Spec-Driven Development (SDD) com IA** para a CPE.

| Pasta | O que é |
| --- | --- |
| [`todo-sdd-demo/`](todo-sdd-demo) | **O repositório** (já com histórico Git da feature 001). Comece pelo `README.md` dele. |
| [`presentation-kit/`](presentation-kit) | Material da apresentação — **não vai para o repositório**: textos das issues e do PR, prompts, spec 002 de reserva, exemplo de spec 003 e o passo a passo para publicar no GitHub. |

## Primeiros passos

1. Instale **Node.js 24** e **Git**.
2. Abra `todo-sdd-demo/` na sua IDE (ex.: Antigravity) e leia o `README.md`.
3. Rode backend e frontend (instruções no README) e confira:
   - `cd backend && npm install && npm run lint && npm run format:check && npm test`
   - `cd frontend && npm install && npm run lint && npm run format:check && npm run build`
4. Para publicar no GitHub e montar a trilha do PR #1, siga `presentation-kit/github-setup.md`.

> ⚠️ Este código foi escrito sem executar `npm install` (o ambiente onde foi gerado não tinha Node.js).
> Rode os comandos do passo 3 antes de apresentar. Se `format:check` apontar diferenças, rode
> `npm run format` na pasta e faça um commit `chore: format`.

> 💡 O repositório abre na branch `TodosCrud` (com a feature 001 completa). A branch `main` contém só o
> setup inicial — o merge acontece no GitHub, pelo PR #1.
