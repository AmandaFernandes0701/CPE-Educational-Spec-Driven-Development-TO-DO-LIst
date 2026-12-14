import TodoModel from "../models/TodoModel.js";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

// Tipos e datas variados de propósito: assim dá para testar filtros (feature 002) com dados reais.
const SAMPLE_TODOS = [
  { title: "Revisar a spec da feature de filtros", type: "work", done: false, daysAgo: 0 },
  { title: "Estudar TanStack Query v5", type: "study", done: false, daysAgo: 1 },
  { title: "Comprar café para a reunião", type: "personal", done: true, daysAgo: 2 },
  { title: "Preparar a apresentação de SDD", type: "work", done: true, daysAgo: 3 },
  { title: "Ler a documentação do Zod", type: "study", done: true, daysAgo: 5 },
  { title: "Marcar consulta no dentista", type: "personal", done: false, daysAgo: 7 },
  { title: "Atualizar o README do projeto", type: "work", done: false, daysAgo: 9 },
  { title: "Fazer exercícios de algoritmos", type: "study", done: false, daysAgo: 12 },
  { title: "Pagar a conta de luz", type: "personal", done: true, daysAgo: 15 },
  { title: "Reunião de alinhamento com o cliente", type: "work", done: true, daysAgo: 20 },
  { title: "Assistir à aula de MongoDB", type: "study", done: false, daysAgo: 25 },
  { title: "Organizar a mesa de trabalho", type: "personal", done: false, daysAgo: 30 },
];

export async function seedTodos() {
  const now = Date.now();
  const documents = SAMPLE_TODOS.map(({ daysAgo, ...todo }) => {
    const date = new Date(now - daysAgo * DAY_IN_MS);
    return { ...todo, createdAt: date, updatedAt: date, __v: 0 };
  });

  await TodoModel.deleteMany({});
  // Inserção direta na coleção para manter as datas de criação no passado
  // (o Mongoose sobrescreveria createdAt com a data atual).
  await TodoModel.collection.insertMany(documents);

  return documents.length;
}
