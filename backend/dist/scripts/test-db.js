"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = require("@/lib/prisma");
async function main() {
    const result = await prisma_1.prisma.$queryRaw `SELECT 1 AS ok`;
    console.log("Database connection OK:", result);
}
main().catch((error) => {
    console.error("Connection failed:", error.message);
    process.exit(1);
}).finally(() => prisma_1.prisma.$disconnect);
