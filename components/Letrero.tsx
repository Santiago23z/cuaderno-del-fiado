"use client";

import Link from "next/link";
import { getLetreroFontSize } from "@/lib/letrero";

interface LetreroProps {
  /** Store name, shown in the sign's big block letters. */
  nombre: string;
  /** Smaller version used on the client detail screen. */
  compact?: boolean;
  /** Shows a discreet "Cambiar nombre" pencil link, only on the main sign. */
  onEditar?: () => void;
  /** Shows a "Volver" link, only on the compact sign. */
  volverHref?: string;
}

export default function Letrero({ nombre, compact = false, onEditar, volverHref }: LetreroProps) {
  const mostrarFilaSuperior = Boolean(volverHref || onEditar);

  return (
    <div className={`w-full border-b-[3px] border-black bg-amarillo ${compact ? "py-3" : "py-5"}`}>
      <div className="mx-auto max-w-[30rem] px-4">
        {mostrarFilaSuperior && (
          <div className="mb-1 flex items-center justify-between gap-2">
            {volverHref ? (
              <Link
                href={volverHref}
                className="flex min-h-11 items-center text-sm font-bold text-black underline underline-offset-2"
              >
                Volver
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}
            {onEditar && (
              <button
                type="button"
                onClick={onEditar}
                className="flex min-h-11 items-center gap-1 text-xs font-bold text-black/70 underline underline-offset-2"
              >
                ✏️ Cambiar nombre
              </button>
            )}
          </div>
        )}

        <div className="text-center">
          <p
            className={`break-words font-letrero uppercase leading-tight ${
              compact ? "letrero-nombre-compacto" : "letrero-nombre"
            }`}
            style={{ fontSize: getLetreroFontSize(nombre, compact) }}
          >
            {nombre}
          </p>
          {!compact && (
            <p className="mt-1 font-eslogan text-xl text-azul sm:text-2xl">Hoy no se fía, mañana sí</p>
          )}
        </div>
      </div>
    </div>
  );
}
