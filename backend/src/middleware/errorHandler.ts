import { AppError, type FieldError } from "@/lib/errors";
import { ErrorRequestHandler, NextFunction, Request, RequestHandler, Response } from "express";
import { ZodError } from "zod";

type ErrorBody = {
    code: string,
    message: string,
    fields?: FieldError[]
};

function hasProp<K extends string>(value: unknown, key: K): value is Record<K, unknown> {
    return typeof value === "object" && value !== null && key in value;
}

export const notFoundHandler: RequestHandler = (_req, _res, next) => {
    next(new AppError(404, "NOT_FOUND", "Rota não encontrada"))
}

export const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
    if (res.headersSent) return next(err);

    let status = 500
    let body: ErrorBody = {
        code: "INTERNAL_ERROR",
        message: "Erro interno. Tente novamente mais tarde."
    }

    if (err instanceof AppError) {
        status = err.status,
            body = {
                code: err.code,
                message: err.message,
                ...(err.fields && { fields: err.fields })
            }
    } else if (err instanceof ZodError) {
        status = 422;
        body = {
            code: "VALIDATION_ERROR",
            message: "Dados inválidos.",
            fields: err.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message
            })),
        };
    } else if (hasProp(err, "code") && err.code === "P2002") {
        status = 409;
        body = {
            code: "CONFLICT",
            message: "Este registro já existe."
        }
    } else if (hasProp(err, "type") && err.type === "entity.too.large") {
        status = 413;
        body = {
            code: "PAYLOAD_TOO_LARGE",
            message: "Requisição muito grande."
        }
    } else if (hasProp(err, "type") && err.type === "entity.parse.failed") {
        status = 400;
        body = {
            code: "INVALID_JSON",
            message: "JSON inválido"
        }
    } else {
        console.error(err);

    }

    res.status(status).json(body)
}