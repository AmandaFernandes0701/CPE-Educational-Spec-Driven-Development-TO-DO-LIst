import mongoose from "mongoose";

export async function startDatabase() {
  let uri = process.env.MONGO_URI;
  let isInMemory = false;

  if (!uri) {
    const { MongoMemoryServer } = await import("mongodb-memory-server");
    const memoryServer = await MongoMemoryServer.create();
    uri = memoryServer.getUri();
    isInMemory = true;
    console.log("MONGO_URI vazio: usando banco em memória (os dados somem ao reiniciar)");
  }

  await mongoose.connect(uri);
  console.log("Banco de dados conectado");

  return { isInMemory };
}
