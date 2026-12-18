"use client";

import { useState } from "react";
import { validateNombreTienda } from "@/lib/validation";

interface EstadoVacioProps {
  /** False on a first-time visit (no store name saved yet): shows the
   * "name your store" onboarding instead of the usual empty state. */
  hasStoredName: boolean;
  onAddFirst: () => void;
  onLoadExample: () => void;
  /** Called once the owner submits a valid store name. */
  onGuardarNombre: (nombre: string) => void;
  /** Called on every keystroke, so the label up top updates live. */
  onDraftChange: (draft: string) => void;
}

export default function EstadoVacio({
  hasStoredName,
  onAddFirst,
  onLoadExample,
  onGuardarNombre,
  onDraftChange,
}: EstadoVacioProps) {
  const [nombre, setNombre] = useState("");
  const [error, setError] = useState<string>();

  if (!hasStoredName) {
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const result = validateNombreTienda(nombre);
      if (!result.valid) {
        setError(result.error);
        return;
      }
      onGuardarNombre(nombre.trim());
    };

    return (
      <div className="flex flex-col items-start gap-3 py-6">
        <p className="text-xl font-bold text-ink sm:text-2xl">¿Cómo se llama tu tienda?</p>
        <p className="text-ink-muted">Escríbelo y mira cómo queda en la etiqueta de arriba.</p>
        <form onSubmit={handleSubmit} className="mt-2 flex w-full flex-col gap-3">
          <div>
            <label htmlFor="nombre-tienda-inicial" className="sr-only">
              Nombre de tu tienda
            </label>
            <input
              id="nombre-tienda-inicial"
              name="nombre-tienda-inicial"
              type="text"
              value={nombre}
              maxLength={28}
              onChange={(e) => {
                setNombre(e.target.value);
                onDraftChange(e.target.value);
                if (error) setError(undefined);
              }}
              placeholder="Ej: Tienda La Esquina"
              className="w-full rounded-md border border-line bg-paper px-4 py-3 text-2xl text-ink outline-none"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "nombre-tienda-inicial-error" : undefined}
            />
            {error && (
              <p id="nombre-tienda-inicial-error" className="mt-1 text-sm text-danger">
                {error}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="flex min-h-11 items-center justify-center rounded-md bg-ink px-4 py-3 font-medium text-paper-light transition-opacity hover:opacity-90 motion-reduce:transition-none"
          >
            Guardar nombre
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-3 py-6">
      <p className="text-xl font-bold text-ink sm:text-2xl">Tu cuaderno está en blanco</p>
      <p className="text-ink-muted">Anota a quién le fías y cuánto. Nosotros sumamos.</p>
      <div className="mt-2 flex w-full flex-col gap-3">
        <button
          type="button"
          onClick={onAddFirst}
          className="flex min-h-11 items-center justify-center rounded-md bg-ink px-4 py-3 font-medium text-paper-light transition-opacity hover:opacity-90 motion-reduce:transition-none"
        >
          Anotar primer cliente
        </button>
        <button
          type="button"
          onClick={onLoadExample}
          className="flex min-h-11 items-center justify-center rounded-md border border-line px-4 py-3 font-medium text-ink transition-colors hover:bg-ink/5 motion-reduce:transition-none"
        >
          Ver un ejemplo
        </button>
      </div>
    </div>
  );
}
