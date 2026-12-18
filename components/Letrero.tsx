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
    <div className={`relative w-full border-b-[3px] border-black bg-amarillo ${compact ? "py-3" : "py-6 sm:py-8"}`}>
      {/* Filete: línea fina pintada como marco interior, a unos 8-12px del
          borde, como en los letreros reales de tienda de barrio. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute border-2 border-fiado ${compact ? "inset-2" : "inset-2 sm:inset-3"}`}
      />

      <div
        className={`mx-auto px-4 [container-type:inline-size] ${compact ? "max-w-[30rem]" : "max-w-4xl sm:px-8"}`}
      >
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
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                </svg>
                Cambiar nombre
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
