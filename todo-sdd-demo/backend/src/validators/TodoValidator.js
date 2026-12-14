import mongoose from "mongoose";
import { z } from "zod";
import validateRequest from "../middlewares/validateRequest.js";
import { TODO_TYPES } from "../models/TodoModel.js";

const TITLE_REQUIRED = "O título é obrigatório";
const TITLE_TOO_LONG = "O título deve ter no máximo 120 caracteres";
const TYPE_INVALID = "Tipo inválido. Use: work, personal ou study";
const DONE_INVALID = "O campo done deve ser true ou false";
const EMPTY_UPDATE = "Envie ao menos um campo para atualizar";

const idParams = z.object({
  id: z.string().refine((id) => mongoose.isObjectIdOrHexString(id), "ID inválido"),
});

const titleText = z.string({ error: TITLE_REQUIRED }).trim();
const title = titleText.min(1, TITLE_REQUIRED).max(120, TITLE_TOO_LONG);
const type = z.enum(TODO_TYPES, { error: TYPE_INVALID });
const done = z.boolean({ error: DONE_INVALID });

const updateBody = z.object({
  title: title.optional(),
  type: type.optional(),
  done: done.optional(),
});

const create = validateRequest({
  body: z.object({ title, type }),
});

const update = validateRequest({
  params: idParams,
  body: updateBody.refine((body) => Object.keys(body).length > 0, EMPTY_UPDATE),
});

const destroy = validateRequest({
  params: idParams,
});

export default { create, update, destroy };
