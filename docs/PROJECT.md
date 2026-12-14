# Contexto do produto

> Documento do PO. Explica o "negócio" para o time e para a IA.
> Atualize apenas quando surgir uma entidade, um perfil ou uma mudança de escopo.

## Cliente e objetivo
Projeto fictício, para fins educacionais. "Tarefas CPE" é uma lista de tarefas simples, usada para demonstrar o ciclo de desenvolvimento com SDD e IA.

## Perfis de usuário
- **Visitante:** qualquer pessoa com o link. Não há login nesta versão; todos veem e editam a mesma lista.

## Entidades
- **Todo (tarefa):** título, tipo, se está concluída e data de criação.

## Tipos de tarefa
| No código | Na interface |
| --- | --- |
| `work` | Trabalho |
| `personal` | Pessoal |
| `study` | Estudo |

## Regras de negócio globais
- Máximo de 50 tarefas na lista (o app é público; o limite evita abuso).

## Glossário
| Termo do negócio | No código |
| --- | --- |
| Tarefa | `Todo` |
| Concluída | `done: true` |
| Pendente | `done: false` |
| Tipo | `type` |
| Data de criação | `createdAt` |

## Fora de escopo
Login e múltiplos usuários · compartilhamento · notificações · anexos · prazos (due dates)
