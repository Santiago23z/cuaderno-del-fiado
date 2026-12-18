"use client";

import { useState } from "react";
import Modal from "./Modal";
import { validateNombreTienda } from "@/lib/validation";

interface ModalNombreTiendaProps {
  open: boolean;
  nombreActual: string;
  onClose: () => void;
  onSubmit: (nombre: string) => void;
}

/**
 * Only mounted while the modal is open, so every open starts fresh with the
 * store's current name already filled in.
 */
export default function ModalNombreTienda({ open, nombreActual, onClose, onSubmit }: ModalNombreTiendaProps) {
  const [nombre, setNombre] = useState(nombreActual);
  const [error, setError] = useState<string>();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = validateNombreTienda(nombre);
    if (!result.valid) {
      setError(result.error);
      return;
    }
    onSubmit(nombre.trim());
  }

  return (
    <Modal open={open} title="Cambiar nombre" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <div>
          <label htmlFor="nombre-tienda" className="mb-1 block text-sm font-medium text-ink-light">
            Nombre de tu tienda
          </label>
          <input
            id="nombre-tienda"
            name="nombre-tienda"
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            maxLength={28}
            placeholder="Ej: Tienda La Esquina"
            className="w-full rounded border-2 border-black bg-white px-4 py-3 text-black outline-none"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "nombre-tienda-error" : undefined}
          />
          {error && (
            <p id="nombre-tienda-error" className="mt-1 text-sm text-danger">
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
    </Modal>
  );
}
