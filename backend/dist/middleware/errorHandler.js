"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = exports.notFoundHandler = void 0;
const errors_1 = require("@/lib/errors");
const zod_1 = require("zod");
function hasProp(value, key) {
    return typeof value === "object" && value !== null && key in value;
}
const notFoundHandler = (_req, _res, next) => {
    next(new errors_1.AppError(404, "NOT_FOUND", "Rota não encontrada"));
};
exports.notFoundHandler = notFoundHandler;
const errorHandler = (err, _req, res, next) => {
    if (res.headersSent)
        return next(err);
    let status = 500;
    let body = {
        code: "INTERNAL_ERROR",
        message: "Erro interno. Tente novamente mais tarde."
    };
    if (err instanceof errors_1.AppError) {
        status = err.status,
            body = {
                code: err.code,
                message: err.message,
                ...(err.fields && { fields: err.fields })
            };
    }
    else if (err instanceof zod_1.ZodError) {
        status = 422;
        body = {
            code: "VALIDATION_ERROR",
            message: "Dados inválidos.",
            fields: err.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message
            })),
        };
    }
    else if (hasProp(err, "code") && err.code === "P2002") {
        status = 409;
        body = {
            code: "CONFLICT",
            message: "Este registro já existe."
        };
    }
    else if (hasProp(err, "type") && err.type === "entity.too.large") {
        status = 413;
        body = {
            code: "PAYLOAD_TOO_LARGE",
            message: "Requisição muito grande."
        };
    }
    else if (hasProp(err, "type") && err.type === "entity.parse.failed") {
        status = 400;
        body = {
            code: "INVALID_JSON",
            message: "JSON inválido"
        };
    }
    else {
        console.error(err);
    }
    res.status(status).json(body);
};
exports.errorHandler = errorHandler;
