import mongoose from "mongoose";
import { startDatabase } from "../src/config/database.js";
import { seedTodos } from "../src/seeds/seedTodos.js";

async function run() {
  if (!process.env.MONGO_URI) {
    console.log("Defina MONGO_URI no .env para popular um banco real.");
    console.log("Sem MONGO_URI, o servidor já sobe com dados de exemplo em memória.");
    return;
  }

  await startDatabase();
  const total = await seedTodos();
  console.log(`${total} tarefas de exemplo criadas`);
  await mongoose.disconnect();
}

run();
