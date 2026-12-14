import { Router } from "express";
import TodoRoutes from "./TodoRoutes.js";

const routes = Router();

routes.use("/todos", TodoRoutes);

export default routes;
