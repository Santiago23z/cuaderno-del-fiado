"use client";

import { useState } from "react";
import { validateNombreTienda } from "@/lib/validation";

interface EstadoVacioProps {
  /** False on a first-time visit (no store name saved yet): shows the
   * "paint your sign" onboarding instead of the usual empty state. */
  hasStoredName: boolean;
  onAddFirst: () => void;
  onLoadExample: () => void;
  /** Called once the owner submits a valid store name. */
  onPintarLetrero: (nombre: string) => void;
  /** Called on every keystroke, so the sign up top updates live. */
  onDraftChange: (draft: string) => void;
}

export default function EstadoVacio({
  hasStoredName,
  onAddFirst,
  onLoadExample,
  onPintarLetrero,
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
      onPintarLetrero(nombre.trim());
    };

    return (
      <div className="flex flex-col items-center gap-4 border-2 border-black px-6 py-10 text-center">
        <p className="text-xl font-bold text-ink">¿Cómo se llama tu tienda?</p>
        <p className="text-ink-muted">Escríbelo y mira cómo se pinta el letrero de arriba.</p>
        <form onSubmit={handleSubmit} className="mt-2 flex w-full flex-col gap-3">
          <div className="text-left">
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
              className="w-full rounded border-2 border-black px-4 py-3 text-ink outline-none"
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
            className="flex min-h-11 items-center justify-center rounded border-2 border-black bg-amarillo px-4 py-3 font-bold text-black transition-opacity hover:opacity-90 motion-reduce:transition-none"
          >
            Pintar letrero
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 border-2 border-black px-6 py-10 text-center">
      <p className="text-xl font-bold text-ink">Tu cuaderno está en blanco</p>
      <p className="text-ink-muted">Anota a quién le fías y cuánto. Nosotros sumamos.</p>
      <div className="mt-2 flex w-full flex-col gap-3">
        <button
          type="button"
          onClick={onAddFirst}
          className="flex min-h-11 items-center justify-center rounded border-2 border-black bg-ink px-4 py-3 font-bold text-paper-light transition-opacity hover:opacity-90 motion-reduce:transition-none"
        >
          Anotar primer cliente
        </button>
        <button
          type="button"
          onClick={onLoadExample}
          className="flex min-h-11 items-center justify-center rounded border-2 border-black bg-white px-4 py-3 font-bold text-ink transition-colors hover:bg-black/5 motion-reduce:transition-none"
        >
          Ver un ejemplo
        </button>
      </div>
    </div>
  );
}
