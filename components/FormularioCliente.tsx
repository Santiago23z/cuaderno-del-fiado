"use client";

import { useState } from "react";
import { validateClientName, validatePhone } from "@/lib/validation";
import type { ClienteFormData } from "@/hooks/useClientes";

interface FormularioClienteProps {
  mode: "add" | "edit";
  initialData?: ClienteFormData;
  onSubmit: (data: ClienteFormData) => void;
}

/**
 * Only mounted while the modal is open (the parent `<Modal>` renders `null`
 * otherwise), so every open starts with a fresh, correctly-initialized form
 * with no extra effect needed to "reset" it.
 */
export default function FormularioCliente({ mode, initialData, onSubmit }: FormularioClienteProps) {
  const [name, setName] = useState(initialData?.name ?? "");
  const [phone, setPhone] = useState(initialData?.phone ?? "");
  const [nameError, setNameError] = useState<string>();
  const [phoneError, setPhoneError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;

    const nameResult = validateClientName(name);
    const phoneResult = validatePhone(phone);
    setNameError(nameResult.error);
    setPhoneError(phoneResult.error);
    if (!nameResult.valid || !phoneResult.valid) return;

    setSubmitting(true);
    onSubmit({ name: name.trim(), phone: phone.trim() || undefined });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div>
        <label htmlFor="nombre-cliente" className="mb-1 block text-sm font-medium text-ink-light">
          Nombre
        </label>
        <input
          id="nombre-cliente"
          name="nombre-cliente"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ej: Don Jorge"
          className="w-full rounded-xl border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-ink-light"
          aria-invalid={Boolean(nameError)}
          aria-describedby={nameError ? "nombre-cliente-error" : undefined}
        />
        {nameError && (
          <p id="nombre-cliente-error" className="mt-1 text-sm text-danger">
            {nameError}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="celular-cliente" className="mb-1 block text-sm font-medium text-ink-light">
          Celular (opcional)
        </label>
        <input
          id="celular-cliente"
          name="celular-cliente"
          type="tel"
          inputMode="numeric"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="3001234567"
          className="w-full rounded-xl border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-ink-light"
          aria-invalid={Boolean(phoneError)}
          aria-describedby={phoneError ? "celular-cliente-error" : undefined}
        />
        {phoneError && (
          <p id="celular-cliente-error" className="mt-1 text-sm text-danger">
            {phoneError}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-2 flex min-h-11 items-center justify-center rounded-xl bg-ink px-4 py-3 font-medium text-paper-light transition-opacity hover:opacity-90 disabled:opacity-60 motion-reduce:transition-none"
      >
        {mode === "add" ? "Agregar cliente" : "Guardar cambios"}
      </button>
    </form>
  );
}
