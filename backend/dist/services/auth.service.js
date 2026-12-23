"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = createUser;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma_1 = require("@/lib/prisma");
async function createUser(name, email, password) {
    const exist = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (exist)
        throw new Error("EMAIL_IN_USE");
    const salt = process.env.BCRYPT_SALT_ROUNDS;
    const passwordHash = await bcryptjs_1.default.hash(password, Number(salt));
    const user = await prisma_1.prisma.user.create({
        data: { name, email, password: passwordHash },
        select: {
            id: true,
            name: true,
            email: true,
            createdAt: true
        }
    });
    return user;
}
