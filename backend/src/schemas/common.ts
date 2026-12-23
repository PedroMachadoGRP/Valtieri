import z from "zod"

const MAX_MONEY = 9_999_999_999.99

const hasAtMostTwoDecimals = (value: number) => Math.round(value * 100) / 100 === value

export const moneySchema = z.number({ error: "Informe um valor numérico." })
    .gt(0, "O valor deve ser maior que zero.")
    .max(MAX_MONEY, "O valor é alto demais.")
    .refine(hasAtMostTwoDecimals, "use no máximo 2 casa decimais");



export const uuidSchema = z.uuid({ error: "Identificador inválido." });

export const monthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/,"Use o formato AAAA-MM")