"use client";
import Button from "@/app/components/ui/Button";
import Field from "@/app/components/ui/Field";
import CurrencyField from "@/app/components/ui/layout/currencyField";
import StepProgress from "@/app/components/ui/layout/stepProgress";
import SecundaryButton from "@/app/components/ui/SecundaryButton";
import { Cross, Plus, X } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useRef, useState } from "react";

type Expense = {
  id: number;
  name: string;
  amount: number;
};

export default function Page() {
  const router = useRouter();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [name, setName] = useState("");
  const [amount, setAmout] = useState("");
  const [loading, setLoading] = useState(false);
  let nextId = useRef(1);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const income = 0;
  const overIncome = income > 0 && total > income;

  function addExpenses() {
    const parsedAmout = parseFloat(amount);
    if (!name.trim() || !parsedAmout || parsedAmout <= 0) return;

    const id = nextId.current++

    setExpenses((prev) => [
      ...prev,
      { id: id, name: name.trim(), amount: parsedAmout },
    ]);
    setName("");
    setAmout("");
  }

  function removeExpenses(id: number) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  async function handleContinue() {
    router.push("/expenses");
  }

  async function handleBack() {
    router.push("/income");
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <header className="shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="text-(length:--text-subtitle) pl-2">Valtieri</h2>

          <div className="flex flex-row items-center gap-4 p-1">
            <h3>User</h3>

            <button className="bg-transparent w-20 border border-(--color-border) rounded-(--radius) hover:bg-(--color-surface) hover:cursor-pointer">
              Sair
            </button>
          </div>
        </div>

        <hr className="border-(--color-border)" />
      </header>

      <main className="flex-1 flex flex-col justify-center items-center gap-6 min-h-0">
        <section className="flex flex-col w-150 max-w-full px-6 gap-3">
          <StepProgress current={2} total={3} />

          <div className="flex flex-col">
            <h2 className="text-(length:--text-title)">Gastos obrigatorios</h2>

            <p className="text-(--color-text-secondary)">
              O que você não pode deixar de pagar? Aluguel, transporte, celular,
              plano de saúde…
            </p>
          </div>
        </section>

        <section className="bg-(--color-surface) w-140 max-w-full min-h-71.25 rounded-(--radius) p-6 flex flex-col justify-between">
          <div className="flex flex-col">
            <div className="flex flex-row justify-between border border-(--color-border) bg-(--color-background) p-2 w-full h-auto">
              <h2>Total dos gastos</h2>
              <h2>R$ {total}</h2>
            </div>
          </div>

          <div className="flex flex-col gap-2 min-h-12">
            {expenses.length === 0 ? (
              <p className="text-(length:--text-medium) text-center py-2">
                Nenhum gasto adicionado
              </p>
            ) : (
              expenses.map((e) => (
                <div
                  key={e.id}
                  className="flex items-center gap-3 px-3 py-3 bg-(--color-background) border border-(--color-border) rounde-(--radius)"
                >
                  <span className="flex-1 text-(--text-small) font-medium">
                    {e.name}
                  </span>
                  <span className="flex-1 text-(--text-small) font-medium">
                    R${e.amount}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeExpenses(e.id)}
                    aria-label={`Remover ${e.name}`}
                    className="w-8 h-8 flex items-center justify-center rounded-md text-2xl text-(--color-text-secondary) hover:text-(--color-alert) hover:bg-[rgba(248,113,113,0.1)] transition-colors cursor-pointer border-none bg-transparent text-[15px]"
                  >
                    X
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="grid grid-cols-[1fr_auto_auto] gap-2 items-end">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="exp-name">Nome do gasto</label>
              <input
                id="exp-name"
                type="text"
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter")
                    document.getElementById("exp-amount")?.focus();
                }}
                className="h-11 w-70 rounded-(--radius) border border-(--color-border) bg-(--color-surface) px-(--space-2) text-(--color-text) placeholder:text-(--color-text-secondary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-primary-light)"
              />
            </div>

            <div className="flex flex-col gap-1.5 w-35">
              <label htmlFor="exp-expense">Valor (R$)</label>
              <input
                id="exp-expense"
                type="number"
                placeholder="0,00"
                min="0"
                step="0.01"
                onChange={(e) => setAmout(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") addExpenses();
                }}
                className="h-12 w-full rounded-(--radius) border border-(--color-border) bg-(--color-background) px-3"
              />
            </div>

            <button
              type="button"
              onClick={addExpenses}
              className="flex items-center justify-center  w-12 h-12 shrink-0 bg-(--color-primary) rounded-(--radius) hover:cursor-pointer"
            >
              <Plus />
            </button>
          </div>
        </section>

        <div className="flex flex-row items-start w-xl max-w-full px-2 gap-2">
          <SecundaryButton onClick={handleBack}>Voltar</SecundaryButton>
          <Button className="w-full" onClick={handleContinue}>
            Continuar
          </Button>
        </div>
      </main>
    </div>
  );
}
