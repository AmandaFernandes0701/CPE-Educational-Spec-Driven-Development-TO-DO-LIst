# Publicar no GitHub e montar a trilha do PR #1

O repositório `todo-sdd-demo/` já vem com o histórico Git:

```
main        chore: project setup
TodosCrud   docs: add spec 001 (draft)                      ← tag step-spec-draft
            docs: apply review to spec 001 (todo limit)...  ← tag step-spec-approved
            feat: todos backend ...
            test: todos integration tests
            feat: todos seed data
            feat: todos page ...
            docs: list todo files as references in AGENTS.md
            docs: mark spec 001 as done
```

As tags permitem enviar a branch **aos poucos**, para o PR mostrar a sequência real:
spec em rascunho → revisão → código.

## 0. Antes de publicar

```bash
cd todo-sdd-demo
git status                     # deve estar limpo, na branch TodosCrud

cd backend && npm install && npm run lint && npm run format:check && npm test && cd ..
cd frontend && npm install && npm run lint && npm run format:check && npm run build && cd ..
```

- Se `format:check` apontar arquivos, rode `npm run format` na pasta e faça
  `git commit -am "chore: format"` na branch `TodosCrud`.
- Os commits estão assinados por um dev fictício, "Dev CPE <dev@cpe.example>" — combina com a
  história da demo. Os próximos commits (os seus) usarão o seu `git config` normalmente.

## 1. Criar o repositório

No GitHub: **New repository** → nome `todo-sdd-demo` → **Public** → **sem** README, .gitignore ou licença.

```bash
git remote add origin <URL_DO_REPO>
git push -u origin main
```

## 2. Issue #1

Crie a issue com o texto de `issue-01-todos-crud.md`.

## 3. PR em rascunho só com a spec

```bash
git push origin step-spec-draft:refs/heads/TodosCrud
```

No GitHub, abra um **Draft pull request** `TodosCrud` → `main` com o texto de `pr-01-description.md`
(marque "Spec (rascunho para aprovação)").

## 4. Revisão do Dev Líder

Na aba **Files changed**, comente na spec com o comentário do Dev Líder (em `pr-01-description.md`).

## 5. Spec revisada e aprovada

```bash
git push origin step-spec-approved:refs/heads/TodosCrud
```

Responda ao comentário com a resposta do dev.

## 6. Código

```bash
git push origin TodosCrud
```

Atualize a descrição (marque "Implementação"), clique em **Ready for review**, espere o CI ficar verde
e faça o merge com **Create a merge commit** (preserva a trilha de commits).

## 7. Issue #2

Crie a issue com o texto de `issue-02-todos-filters.md` (apague o comentário HTML do topo).

## 8. Checkpoints da demo

```bash
git checkout main
git pull
git branch demo-start
git push origin demo-start

git checkout -b demo-spec-002
cp ../presentation-kit/spec-002-fallback.md docs/specs/002-todos-filters.md
git add docs/specs/002-todos-filters.md
git commit -m "docs: add spec 002 (fallback)"
git push origin demo-spec-002

git checkout demo-start
```

Na apresentação, comece em `demo-start`. Se a fase ao vivo travar: `git checkout demo-spec-002`.

## 9. (Opcional) Lockfiles

Depois do merge, commite os `package-lock.json` gerados pelo `npm install` e troque `npm install` por
`npm ci` no `.github/workflows/ci.yml`.
