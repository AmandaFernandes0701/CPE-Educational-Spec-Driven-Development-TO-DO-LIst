import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../src/app.js";
import TodoModel, { MAX_TODOS } from "../src/models/TodoModel.js";

const NON_EXISTENT_ID = "64b7f0f0f0f0f0f0f0f0f0f0";
const TITLE_REQUIRED = "O título é obrigatório";
const TITLE_TOO_LONG = "O título deve ter no máximo 120 caracteres";
const TYPE_INVALID = "Tipo inválido. Use: work, personal ou study";

async function createTodoInDatabase(overrides = {}) {
  return TodoModel.create({ title: "Tarefa de teste", type: "work", ...overrides });
}

function getTodos() {
  return request(app).get("/todos");
}

function postTodo(body) {
  return request(app).post("/todos").send(body);
}

function putTodo(id, body) {
  return request(app).put(`/todos/${id}`).send(body);
}

function deleteTodo(id) {
  return request(app).delete(`/todos/${id}`);
}

describe("GET /todos", () => {
  it("retorna lista vazia quando não há tarefas", async () => {
    const response = await getTodos();

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });

  it("retorna as tarefas da mais recente para a mais antiga", async () => {
    await createTodoInDatabase({ title: "Primeira" });
    await createTodoInDatabase({ title: "Segunda" });

    const response = await getTodos();

    expect(response.body.map((todo) => todo.title)).toEqual(["Segunda", "Primeira"]);
  });
});

describe("POST /todos", () => {
  it("cria uma tarefa pendente", async () => {
    const response = await postTodo({ title: "Estudar", type: "study" });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({ title: "Estudar", type: "study", done: false });
    expect(response.body._id).toBeDefined();
  });

  it("remove espaços das pontas do título", async () => {
    const response = await postTodo({ title: "  Estudar  ", type: "study" });

    expect(response.body.title).toBe("Estudar");
  });

  it("ignora o campo done enviado na criação", async () => {
    const response = await postTodo({ title: "Estudar", type: "study", done: true });

    expect(response.body.done).toBe(false);
  });

  it.each([
    ["sem título", { type: "work" }, TITLE_REQUIRED],
    ["com título só de espaços", { title: "   ", type: "work" }, TITLE_REQUIRED],
    ["com título muito longo", { title: "a".repeat(121), type: "work" }, TITLE_TOO_LONG],
    ["com tipo inválido", { title: "Teste", type: "hobby" }, TYPE_INVALID],
  ])("retorna 400 %s", async (_case, body, message) => {
    const response = await postTodo(body);

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(message);
  });

  it("retorna 409 ao atingir o limite de tarefas", async () => {
    const todos = Array.from({ length: MAX_TODOS }, (_, index) => ({
      title: `Tarefa ${index}`,
      type: "work",
    }));
    await TodoModel.insertMany(todos);

    const response = await postTodo({ title: "Mais uma", type: "work" });

    expect(response.status).toBe(409);
    expect(response.body.message).toContain("Limite de 50 tarefas");
  });
});

describe("PUT /todos/:id", () => {
  it("edita o título", async () => {
    const todo = await createTodoInDatabase();

    const response = await putTodo(todo._id, { title: "Novo título" });

    expect(response.status).toBe(200);
    expect(response.body.title).toBe("Novo título");
  });

  it("marca a tarefa como concluída", async () => {
    const todo = await createTodoInDatabase();

    const response = await putTodo(todo._id, { done: true });

    expect(response.status).toBe(200);
    expect(response.body.done).toBe(true);
  });

  it("retorna 400 com body vazio", async () => {
    const todo = await createTodoInDatabase();

    const response = await putTodo(todo._id, {});

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Envie ao menos um campo para atualizar");
  });

  it("retorna 400 com done inválido", async () => {
    const todo = await createTodoInDatabase();

    const response = await putTodo(todo._id, { done: "sim" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("O campo done deve ser true ou false");
  });

  it("retorna 400 com ID inválido", async () => {
    const response = await putTodo("123", { done: true });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("ID inválido");
  });

  it("retorna 404 para tarefa inexistente", async () => {
    const response = await putTodo(NON_EXISTENT_ID, { done: true });

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Tarefa não encontrada");
  });
});

describe("DELETE /todos/:id", () => {
  it("exclui a tarefa", async () => {
    const todo = await createTodoInDatabase();

    const response = await deleteTodo(todo._id);

    expect(response.status).toBe(200);
    expect(await TodoModel.countDocuments()).toBe(0);
  });

  it("retorna 400 com ID inválido", async () => {
    const response = await deleteTodo("123");

    expect(response.status).toBe(400);
  });

  it("retorna 404 para tarefa inexistente", async () => {
    const response = await deleteTodo(NON_EXISTENT_ID);

    expect(response.status).toBe(404);
  });
});

describe("Rotas desconhecidas", () => {
  it("retorna 404", async () => {
    const response = await request(app).get("/nao-existe");

    expect(response.status).toBe(404);
  });
});
