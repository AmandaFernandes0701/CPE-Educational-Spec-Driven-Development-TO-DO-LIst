import api from "./api";

export async function getTodos() {
  const { data } = await api.get("/todos");
  return data;
}

export async function createTodo(todo) {
  const { data } = await api.post("/todos", todo);
  return data;
}

export async function updateTodo({ id, ...changes }) {
  const { data } = await api.put(`/todos/${id}`, changes);
  return data;
}

export async function deleteTodo(id) {
  const { data } = await api.delete(`/todos/${id}`);
  return data;
}
