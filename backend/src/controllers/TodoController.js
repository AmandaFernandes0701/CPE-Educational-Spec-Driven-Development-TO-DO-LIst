import TodoModel, { MAX_TODOS } from "../models/TodoModel.js";

export async function getAll(req, res) {
  try {
    const todos = await TodoModel.find().sort({ createdAt: -1, _id: -1 });
    return res.status(200).json(todos);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao buscar tarefas", error: error.message });
  }
}

export async function create(req, res) {
  try {
    const total = await TodoModel.countDocuments();
    if (total >= MAX_TODOS) {
      return res.status(409).json({
        message: `Limite de ${MAX_TODOS} tarefas atingido. Exclua alguma para criar outra.`,
      });
    }

    const todo = await TodoModel.create(req.body);
    return res.status(201).json(todo);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao criar tarefa", error: error.message });
  }
}

export async function update(req, res) {
  try {
    const todo = await TodoModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!todo) {
      return res.status(404).json({ message: "Tarefa não encontrada" });
    }

    return res.status(200).json(todo);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao atualizar tarefa", error: error.message });
  }
}

export async function destroy(req, res) {
  try {
    const todo = await TodoModel.findByIdAndDelete(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: "Tarefa não encontrada" });
    }

    return res.status(200).json({ message: "Tarefa excluída com sucesso" });
  } catch (error) {
    return res.status(500).json({ message: "Erro ao excluir tarefa", error: error.message });
  }
}
