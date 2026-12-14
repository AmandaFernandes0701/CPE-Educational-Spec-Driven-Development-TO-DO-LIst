const REQUEST_PARTS = ["params", "query", "body"];

// Recebe schemas Zod ({ params, query, body }) e devolve um middleware Express.
// Se algo for inválido, responde 400 com a primeira mensagem de erro.
// Os valores validados ficam em req.validated (no Express 5, req.query é somente leitura).
export default function validateRequest(schemas) {
  return function validate(req, res, next) {
    req.validated = {};

    for (const part of REQUEST_PARTS) {
      if (!schemas[part]) continue;

      const result = schemas[part].safeParse(req[part] ?? {});
      if (!result.success) {
        return res.status(400).json({ message: result.error.issues[0].message });
      }

      req.validated[part] = result.data;
    }

    if (req.validated.body) {
      req.body = req.validated.body;
    }

    return next();
  };
}
