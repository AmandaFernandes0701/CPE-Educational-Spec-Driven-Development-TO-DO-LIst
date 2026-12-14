import app from "./app.js";
import { startDatabase } from "./config/database.js";
import { seedTodos } from "./seeds/seedTodos.js";

const PORT = process.env.PORT || 8000;

async function start() {
  const { isInMemory } = await startDatabase();

  if (isInMemory) {
    await seedTodos();
  }

  app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
}

start();
