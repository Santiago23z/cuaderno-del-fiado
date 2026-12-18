"use client";

import { getLetreroFontSize } from "@/lib/letrero";

interface EtiquetaCuadernoProps {
  /** Store name, written in Patrick Hand over its own ruled line. An empty
   * (or blank) value renders just the blank ruled line, like a real label
   * nobody has written on yet. */
  nombre: string;
  /** Shows the pencil "Cambiar nombre" button, once the store already has a
   * saved name. */
  onEditar?: () => void;
}

/**
 * Header styled like the white label glued to the cover of a school
 * notebook, with ruled lines to fill in "Nombre" and "Materia". Here it
 * reads "Cuaderno del fiado" / "Tienda: <nombre>", with the store name
 * written big, in Patrick Hand, over a dashed ruled line.
 */
export default function EtiquetaCuaderno({ nombre, onEditar }: EtiquetaCuadernoProps) {
  const vacio = nombre.trim() === "";

  return (
    <div className="rounded-[10px] border-2 border-ink bg-white px-3 py-3 sm:px-4">
      <p className="text-xs font-bold uppercase tracking-wide text-ink-muted">Cuaderno del fiado</p>

      <div className="mt-2 flex items-end justify-between gap-2">
        <p className="min-w-0 flex-1 break-words leading-none text-ink">
          <span className="mr-1 align-middle text-sm font-bold text-ink-muted">Tienda:</span>
          {!vacio && (
            <span className="align-middle font-hand" style={{ fontSize: getLetreroFontSize(nombre) }}>
              {nombre}
            </span>
          )}
        </p>

        {onEditar && (
          <button
            type="button"
            onClick={onEditar}
            aria-label="Cambiar nombre de la tienda"
            className="flex h-11 w-11 shrink-0 items-center justify-center text-ink-muted transition-colors hover:text-ink motion-reduce:transition-none"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
            </svg>
          </button>
        )}
      </div>

      <div className="mt-1 border-b border-dashed border-line" />
    </div>
  );
}
