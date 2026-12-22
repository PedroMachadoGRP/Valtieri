import type { ExpenseType } from "../src/generated/prisma/client"
import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/prisma";

const SEED_PASSWORD = "Teste12345!"

function currentMonthStart(): Date {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Sao_Paulo",
        year: "numeric",
        month: "2-digit",
    }).formatToParts(new Date());
    const year = parts.find((p) => p.type === "year")!.value
    const month = parts.find((p) => p.type === "month")!.value
    return new Date(`${year}-${month}-01T00:00:00.000Z`);
}

function dayOfMonth(monthStart: Date, day: number): Date {
    return new Date(Date.UTC(monthStart.getUTCFullYear(), monthStart.getMonth(), day))
}

type SeedExpenses = {
    id: string;
    name: string;
    amount: string;
    type: ExpenseType
    day: number
}

type SeedAccount = {
    email: string;
    name: string;
    income: string;
    spendingGoal: string;
    expenses: SeedExpenses[];
}

const accounts: SeedAccount[] = [
    {
        email: "a@test.local",
        name: "Account A",
        income: "3500.00",
        spendingGoal: "2500.00",
        expenses: [
            { id: "00000000-0000-4000-8000-0000000000a1", name: "Rent", amount: "1200.00", type: "MANDATORY", day: 5 },
            { id: "00000000-0000-4000-8000-0000000000a2", name: "Streaming", amount: "39.90", type: "PASSIVE", day: 8 },
            { id: "00000000-0000-4000-8000-0000000000a3", name: "Lunch out", amount: "45.50", type: "EXTRA", day: 12 },
        ],
    },
    {
        email: "b@test.local",
        name: "Account B",
        income: "2000.00",
        spendingGoal: "1500.00",
        expenses: [
            { id: "00000000-0000-4000-8000-0000000000b1", name: "Transport", amount: "250.00", type: "MANDATORY", day: 5 },
            { id: "00000000-0000-4000-8000-0000000000b2", name: "Phone plan", amount: "49.90", type: "PASSIVE", day: 10 },
            { id: "00000000-0000-4000-8000-0000000000b3", name: "Cinema", amount: "60.00", type: "EXTRA", day: 14 },
        ],
    },
];

async function main() {
    if (process.env.NODE_ENV === "production") {
        throw new Error("Seed must never run in production")
    }

    const passwordHash = await bcrypt.hash(SEED_PASSWORD, 12)
    const month = currentMonthStart();

    for (const account of accounts) {
        const user = await prisma.user.upsert({
            where: { email: account.email },
            update: { name: account.name, password: passwordHash },
            create: { email: account.email, name: account.name, password: passwordHash },
            select: { id: true }
        });

        const plan = await prisma.monthlyPlan.upsert({
            where: { userId_month: { userId: user.id, month } },
            update: { income: account.income, spenndingGoal: account.spendingGoal },
            create: {
                userId: user.id,
                month,
                income: account.income,
                spenndingGoal: account.spendingGoal
            },
            select: { id: true }
        })

        for (const expense of account.expenses) {
            const data = {
                name: expense.name,
                amount: expense.amount,
                type: expense.type,
                spentAt: dayOfMonth(month, expense.day),
            };
            await prisma.expense.upsert({
                where: { id: expense.id },
                update: data,
                create: { id: expense.id, planId: plan.id, userId: user.id, ...data }
            })
        }
    }

    console.log("Seed finished. Test accounts:");
    for (const account of accounts) {
        console.log(`${account.email} / ${SEED_PASSWORD}`);

    }
}


main().catch((error) => {
    console.error(error);
    process.exitCode = 1;

}).finally(() => prisma.$disconnect());