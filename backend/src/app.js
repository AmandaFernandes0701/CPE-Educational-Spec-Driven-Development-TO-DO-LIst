import cors from "cors";
import express from "express";
import routes from "./routes/index.js";

const app = express();

app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }));

app.get("/", (req, res) => res.status(200).json({ message: "API Tarefas CPE no ar" }));
app.use(routes);

app.use((req, res) => {
  res.status(404).json({ message: `Rota '${req.originalUrl}' não encontrada` });
});

export default app;
