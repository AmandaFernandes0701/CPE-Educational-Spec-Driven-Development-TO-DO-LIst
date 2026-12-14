import { Router } from "express";
import * as TodoController from "../controllers/TodoController.js";
import TodoValidator from "../validators/TodoValidator.js";

const TodoRoutes = Router();

TodoRoutes.get("/", TodoController.getAll);
TodoRoutes.post("/", TodoValidator.create, TodoController.create);
TodoRoutes.put("/:id", TodoValidator.update, TodoController.update);
TodoRoutes.delete("/:id", TodoValidator.destroy, TodoController.destroy);

export default TodoRoutes;
