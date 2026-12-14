"use client"
import Button from "@/app/components/ui/Button";
import CurrencyField from "@/app/components/ui/layout/currencyField";
import StepProgress from "@/app/components/ui/layout/stepProgress";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function Page() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleContinue() {
    router.push("/expenses")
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
        <section className="flex flex-col w-150 max-w-full px-2 gap-3">
          <StepProgress current={1} total={3} />

          <div className="flex flex-col">
            <h2 className="text-(length:--text-title)">
              Quanto entra este mês?
            </h2>

            <p className="text-(--color-text-secondary)">
              Informe sua renda: salário, mesada, bicos, tudo que você recebe
              neste mês.
            </p>
          </div>
        </section>

        <section className="bg-(--color-surface) w-150 max-w-full min-h-60 rounded-(--radius) p-5 flex flex-col items-center justify-center">
          <div className="flex flex-col">
            <h3 className="text-(--color-text-secondary) text-(length:--text-subtitle)">
              Renda atual
            </h3>

            <CurrencyField />
          </div>
        </section>

        <div className="flex flex-col items-start w-150 max-w-full px-2">
          <Button className="w-full" onClick={handleContinue}>Continuar</Button>
        </div>
      </main>
    </div>
  );
}
