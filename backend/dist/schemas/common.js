"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.monthSchema = exports.uuidSchema = exports.moneySchema = void 0;
const zod_1 = __importDefault(require("zod"));
const MAX_MONEY = 9_999_999_999.99;
const hasAtMostTwoDecimals = (value) => Math.round(value * 100) / 100 === value;
exports.moneySchema = zod_1.default.number({ error: "Informe um valor numérico." })
    .gt(0, "O valor deve ser maior que zero.")
    .max(MAX_MONEY, "O valor é alto demais.")
    .refine(hasAtMostTwoDecimals, "use no máximo 2 casa decimais");
exports.uuidSchema = zod_1.default.uuid({ error: "Identificador inválido." });
exports.monthSchema = zod_1.default.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Use o formato AAAA-MM");
