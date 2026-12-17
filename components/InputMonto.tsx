"use client";

import { formatAmountTyped } from "@/lib/money";

interface InputMontoProps {
  id: string;
  label: string;
  /** Raw digits typed so far (no dots), e.g. "12500". */
  value: string;
  onChange: (digits: string) => void;
  autoFocus?: boolean;
}

/** Numeric amount input that formats with thousands dots while typing. */
export default function InputMonto({ id, label, value, onChange, autoFocus }: InputMontoProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-ink-light">
        {label}
      </label>
      <div className="flex items-center gap-2 rounded-xl border border-line bg-paper px-4 py-2">
        <span className="font-display text-3xl text-ink-muted">$</span>
        <input
          id={id}
          name={id}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoFocus={autoFocus}
          placeholder="0"
          value={formatAmountTyped(value)}
          onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
          className="w-full bg-transparent font-display text-3xl text-ink outline-none"
        />
      </div>
    </div>
  );
}
