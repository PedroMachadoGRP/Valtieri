type StepProgressProps = {
  current: 1 | 2 | 3;
  total: number;
};

export default function StepProgress({ current, total }: StepProgressProps) {
  return (
    <div
      className="flex items-center mb-(--space-4)"
      aria-label={`Passo ${current} de ${total}`}
    >
      {Array.from({ length: total }, (_, i) => {
        const step = i + 1;
        const done = step < current;
        const active = step === current;

        return (
          <div key={step} className="flex items-center flex-1 last:flex-none">
            <div
              className={`w-10 h-10  rounded-full flex items-center justify-center text-[12px] font-bold shrink-0 border-2 transition-all duration-200
                ${
                  done
                    ? "bg-(--color-primary) border-(--color-primary) text-white"
                    : active
                      ? "border-(--color-primary) text-(--color-primary) bg-(--color-background)"
                      : "border-(--color-border) text-(--color-text-secondary) bg-(--color-background)"
                }`}
            >
              {done ? "✓" : step}
            </div>
            {step < total && (
              <div
                className={`flex-1 h-0.5 mx-1 transition-all duration-300
                  ${done ? "bg-(--color-primary)" : "bg-(--color-border)"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
