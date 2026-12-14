import mongoose from "mongoose";

export const TODO_TYPES = ["work", "personal", "study"];
export const MAX_TODOS = 50;

const TodoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    type: { type: String, required: true, enum: TODO_TYPES },
    done: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const TodoModel = mongoose.model("todos", TodoSchema);

export default TodoModel;
