import { test } from "node:test";
import assert from "node:assert/strict";
import { CHAR_WIDTH_EM, getLetreroFontSize } from "./letrero.ts";

// Coincide con `html { font-size: 106.25% }` en app/globals.css (16px * 1.0625).
const ROOT_FONT_PX = 17;

/**
 * Resolves a `clamp(<min>rem, <ideal>vw, <max>rem)` string to the font-size
 * (in px) a given viewport width would actually render.
 */
function resolvedFontPx(fontSize: string, viewportPx: number): number {
  const match = fontSize.match(/^clamp\(([\d.]+)rem, ([\d.]+)vw, ([\d.]+)rem\)$/);
  if (!match) throw new Error(`No se pudo leer el clamp: ${fontSize}`);
  const [, minRem, idealVw, maxRem] = match;
  const idealPx = (Number(idealVw) / 100) * viewportPx;
  return Math.min(Math.max(idealPx, Number(minRem) * ROOT_FONT_PX), Number(maxRem) * ROOT_FONT_PX);
}

test("short names (up to 12 characters) get the biggest size bucket", () => {
  assert.equal(getLetreroFontSize("A".repeat(12)), "clamp(2.25rem, 9vw, 3rem)");
});

test("medium names (13 to 20 characters) get the medium size bucket", () => {
  assert.equal(getLetreroFontSize("A".repeat(20)), "clamp(1.75rem, 7vw, 2.5rem)");
});

test("long names (21 to 28, the max allowed) get the smallest size bucket", () => {
  assert.equal(getLetreroFontSize("A".repeat(28)), "clamp(1.375rem, 6vw, 2.125rem)");
});

test("a blank name still resolves to a valid size (treated as length 1)", () => {
  assert.equal(getLetreroFontSize("   "), "clamp(2.25rem, 9vw, 3rem)");
});

test("the max letter height shrinks as names get longer, on a wide screen", () => {
  const corto = resolvedFontPx(getLetreroFontSize("A".repeat(5)), 1200);
  const medio = resolvedFontPx(getLetreroFontSize("A".repeat(16)), 1200);
  const largo = resolvedFontPx(getLetreroFontSize("A".repeat(28)), 1200);
  assert.ok(corto > medio, "un nombre corto debe ser más grande que uno mediano");
  assert.ok(medio > largo, "un nombre mediano debe ser más grande que uno largo");
});

test("never makes a single character wider than the label's own column on a 320px phone", () => {
  // Resta el margen rojo del cuaderno (.margen-cuaderno: padding-left
  // 3.25rem + padding-right 1rem) y el relleno propio de la etiqueta
  // (components/EtiquetaCuaderno.tsx: px-3, 0.75rem a cada lado) del ancho
  // total. El nombre puede pasar a una segunda línea (wrap), así que lo
  // único que de verdad desbordaría horizontalmente es un carácter más
  // ancho que esta columna.
  const margenPx = 3.25 * ROOT_FONT_PX + 1 * ROOT_FONT_PX;
  const etiquetaPaddingPx = 2 * 0.75 * ROOT_FONT_PX;
  const disponiblePx = 320 - margenPx - etiquetaPaddingPx;

  for (let length = 1; length <= 28; length++) {
    const fontSize = getLetreroFontSize("A".repeat(length));
    const px = resolvedFontPx(fontSize, 320);
    const anchoPorCaracter = px * CHAR_WIDTH_EM;
    assert.ok(
      anchoPorCaracter <= disponiblePx,
      `un carácter a ${px.toFixed(1)}px (longitud ${length}) desborda la columna de ${disponiblePx.toFixed(1)}px`
    );
  }
});
