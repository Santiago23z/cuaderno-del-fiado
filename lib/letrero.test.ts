import { test } from "node:test";
import assert from "node:assert/strict";
import { getLetreroFontSize } from "./letrero.ts";

function extraerIdeal(clamp: string): number {
  const match = clamp.match(/^clamp\([\d.]+rem, ([\d.]+)rem, [\d.]+rem\)$/);
  if (!match) throw new Error(`No se pudo leer el clamp: ${clamp}`);
  return Number(match[1]);
}

test("getLetreroFontSize keeps the max size for short names", () => {
  assert.equal(getLetreroFontSize("Ana"), "clamp(1.15rem, 2.50rem, 2.5rem)");
});

test("getLetreroFontSize never shrinks below the minimum, even for very long names", () => {
  const nombreLargo = "A".repeat(32);
  assert.equal(getLetreroFontSize(nombreLargo), "clamp(1.15rem, 1.15rem, 2.5rem)");
});

test("getLetreroFontSize shrinks as the name gets longer", () => {
  const corto = extraerIdeal(getLetreroFontSize("A".repeat(5)));
  const medio = extraerIdeal(getLetreroFontSize("A".repeat(18)));
  const largo = extraerIdeal(getLetreroFontSize("A".repeat(28)));
  assert.ok(corto >= medio, "un nombre corto debe ser >= que uno mediano");
  assert.ok(medio >= largo, "un nombre mediano debe ser >= que uno largo");
});

test("compact mode produces smaller sizes than the default sign", () => {
  const normal = extraerIdeal(getLetreroFontSize("A".repeat(18)));
  const compacto = extraerIdeal(getLetreroFontSize("A".repeat(18), true));
  assert.ok(compacto < normal);
});
