import { prisma } from "@/lib/prisma";
import { error, log } from "node:console";

async function main() {
    const result = await prisma.$queryRaw`SELECT 1 AS ok`;
    console.log("Database connection OK:", result);


}

main().catch((error) => {
    console.error("Connection failed:", error.message);
    process.exit(1)

}).finally(() => prisma.$disconnect)