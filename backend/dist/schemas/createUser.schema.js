"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSchema = void 0;
const zod_1 = require("zod");
exports.registerSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2, "O nome deve ter pelo menos 1 letra").max(255, "Você ultrapassou o limite de caracteres"),
        email: zod_1.z.email().transform((v) => v.toLowerCase()),
        password: zod_1.z.string().min(8, "Senha deve ter no mínimo 8 caracteres")
            .refine((v) => /[A-Z]/.test(v), { message: "A senha deve conter letra maiúscula", })
            .refine((v) => /[a-z]/.test(v), { message: "A senha deve conter letra minúscula", })
            .refine((v) => /\d/.test(v), { message: "A senha deve conter um número", })
            .refine((v) => /[^A-Za-z\d]/.test(v), { message: "A senha deve conter um símbolo com (!?#$%&*)" })
    })
});
