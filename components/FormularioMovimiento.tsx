"use client";

import { useState } from "react";
import InputMonto from "./InputMonto";
import { parseAmountInput } from "@/lib/money";
import { validateAbono, validateFiado } from "@/lib/validation";
import type { MovementType } from "@/lib/types";

interface FormularioMovimientoProps {
  type: MovementType;
  /** Current balance of the client, used to validate abonos. */
  balance: number;
  onSubmit: (amount: number, note?: string) => void;
}

/**
 * Only mounted while the panel is open, so every open starts blank with no
 * extra effect needed to "reset" it.
 */
export default function FormularioMovimiento({ type, balance, onSubmit }: FormularioMovimientoProps) {
  const [digits, setDigits] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;

    const amount = parseAmountInput(digits);
    const result = type === "fiado" ? validateFiado(amount) : validateAbono(balance, amount);
    if (!result.valid) {
      setError(result.error);
      return;
    }

    setSubmitting(true);
    onSubmit(amount, note.trim() || undefined);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <InputMonto id="monto-movimiento" label="Monto" value={digits} onChange={setDigits} autoFocus />
      {error && <p className="-mt-2 text-sm text-danger">{error}</p>}

      <div>
        <label htmlFor="nota-movimiento" className="mb-1 block text-sm font-medium text-ink-light">
          Nota (opcional)
        </label>
        <input
          id="nota-movimiento"
          name="nota-movimiento"
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Ej: 2 panes y una leche"
          className="w-full rounded-xl border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-ink-light"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={`mt-2 flex min-h-11 items-center justify-center rounded-xl px-4 py-3 font-medium text-paper-light transition-opacity hover:opacity-90 disabled:opacity-60 motion-reduce:transition-none ${
          type === "fiado" ? "bg-fiado" : "bg-abono"
        }`}
      >
        {type === "fiado" ? "Registrar fiado" : "Registrar abono"}
      </button>
    </form>
  );
}
