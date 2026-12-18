import { test } from "node:test";
import assert from "node:assert/strict";
import { CHAR_WIDTH_EM, getLetreroFontSize } from "./letrero.ts";

// Coincide con `html { font-size: 106.25% }` en app/globals.css (16px * 1.0625).
const ROOT_FONT_PX = 17;

/**
 * Resolves a `clamp(<min>rem, <ideal>cqw, <max>rem)` string to the font-size
 * (in px) a container of `containerPx` width would actually render, the
 * same way the browser's `clamp()` would once `cqw` is measured against the
 * sign's own container.
 */
function resolvedFontPx(fontSize: string, containerPx: number): number {
  const match = fontSize.match(/^clamp\(([\d.]+)rem, ([\d.]+)cqw, ([\d.]+)rem\)$/);
  if (!match) throw new Error(`No se pudo leer el clamp: ${fontSize}`);
  const [, minRem, idealCqw, maxRem] = match;
  const idealPx = (Number(idealCqw) / 100) * containerPx;
  return Math.min(Math.max(idealPx, Number(minRem) * ROOT_FONT_PX), Number(maxRem) * ROOT_FONT_PX);
}

test("keeps near the max letter height for short names on a wide sign", () => {
  const px = resolvedFontPx(getLetreroFontSize("Ana"), 900);
  assert.equal(px, 7 * ROOT_FONT_PX);
});

test("compact keeps a smaller max letter height than the main sign", () => {
  const px = resolvedFontPx(getLetreroFontSize("Ana", true), 450);
  assert.equal(px, 3 * ROOT_FONT_PX);
});

test("never drops below the minimum for very long names", () => {
  const nombreLargo = "A".repeat(32);
  const px = resolvedFontPx(getLetreroFontSize(nombreLargo), 288);
  assert.equal(px, 0.85 * ROOT_FONT_PX);
});

test("compact minimum is smaller than the main sign's", () => {
  const nombreLargo = "A".repeat(32);
  const px = resolvedFontPx(getLetreroFontSize(nombreLargo, true), 288);
  assert.equal(px, 0.7 * ROOT_FONT_PX);
});

test("shrinks as the name gets longer, for a fixed sign width", () => {
  const containerPx = 400;
  const corto = resolvedFontPx(getLetreroFontSize("A".repeat(5)), containerPx);
  const medio = resolvedFontPx(getLetreroFontSize("A".repeat(18)), containerPx);
  const largo = resolvedFontPx(getLetreroFontSize("A".repeat(28)), containerPx);
  assert.ok(corto >= medio, "un nombre corto debe ser >= que uno mediano");
  assert.ok(medio >= largo, "un nombre mediano debe ser >= que uno largo");
});

test("fills most of the sign's width for a typical name, before the max caps it", () => {
  const containerPx = 400;
  const nombre = "MI TIENDA";
  const px = resolvedFontPx(getLetreroFontSize(nombre), containerPx);
  const anchoTexto = nombre.length * CHAR_WIDTH_EM * px;
  assert.ok(anchoTexto / containerPx > 0.5, "debe ocupar más de la mitad del ancho del letrero");
});

test("never overflows a 320px phone for any name from 1 to 28 characters", () => {
  const anchoDisponible = 320 - 2 * 16; // relleno horizontal del letrero (px-4, 16px por lado)
  for (let length = 1; length <= 28; length++) {
    const nombre = "A".repeat(length);
    for (const compact of [false, true]) {
      const px = resolvedFontPx(getLetreroFontSize(nombre, compact), anchoDisponible);
      const anchoTexto = length * CHAR_WIDTH_EM * px;
      assert.ok(
        anchoTexto <= anchoDisponible + 0.01,
        `nombre de ${length} caracteres (compact=${compact}) desborda: ${anchoTexto.toFixed(1)}px > ${anchoDisponible}px`,
      );
    }
  }
});
