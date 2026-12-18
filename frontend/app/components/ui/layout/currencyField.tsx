"use client";

import React, { useState } from "react";

export default function CurrencyField() {
  const [value, setValue] = useState("0");

  return (
    <div>
      <input
        type="number"
        placeholder="0"
        min="0"
        step="0.1"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="bg-[#121e30] text-(length:--text-subtitle) border border-neutral-800 p-1"
      />

      <p className="text-(--color-text-secondary) text-(length:--text-subtitle)">
        R${value}
      </p>
    </div>
  );
}
