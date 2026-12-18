import { test } from "node:test";
import assert from "node:assert/strict";
import { buildWhatsAppMessage, buildWhatsAppLink, extractFirstName } from "./whatsapp.ts";

test("extractFirstName keeps only the first word of a two-word name", () => {
  assert.equal(extractFirstName("María Pérez"), "María");
});

test("extractFirstName keeps Don/Doña together with the next word", () => {
  assert.equal(extractFirstName("Don Jorge"), "Don Jorge");
  assert.equal(extractFirstName("Doña Esperanza"), "Doña Esperanza");
});

test("extractFirstName returns a one-word name as-is", () => {
  assert.equal(extractFirstName("Camilo"), "Camilo");
});

test("buildWhatsAppMessage greets by first name and includes the formatted balance", () => {
  const message = buildWhatsAppMessage("Jorge Ramírez", 50000, "Mi tienda");
  assert.match(message, /^Hola Jorge,/);
  assert.match(message, /\$ 50\.000/);
});

test("buildWhatsAppMessage keeps Don/Doña together when greeting", () => {
  const message = buildWhatsAppMessage("Don Jorge", 50000, "Mi tienda");
  assert.match(message, /^Hola Don Jorge,/);
});

test("buildWhatsAppMessage says 'la tienda' when the store has no custom name", () => {
  const message = buildWhatsAppMessage("Jorge", 50000, "Mi tienda");
  assert.match(message, /en la tienda quedó/);
});

test("buildWhatsAppMessage says 'la tienda' when the store name is empty", () => {
  const message = buildWhatsAppMessage("Jorge", 50000, "");
  assert.match(message, /en la tienda quedó/);
});

test("buildWhatsAppMessage uses the store's own name when it has one", () => {
  const message = buildWhatsAppMessage("Jorge", 50000, "Tienda La Esquina");
  assert.match(message, /en Tienda La Esquina quedó/);
});

test("buildWhatsAppLink uses the +57 prefix when there's a valid phone", () => {
  const link = buildWhatsAppLink("3001234567", "Jorge", 50000, "Mi tienda");
  assert.match(link, /^https:\/\/wa\.me\/573001234567\?text=/);
});

test("buildWhatsAppLink falls back to no recipient when there's no phone", () => {
  const link = buildWhatsAppLink(undefined, "Jorge", 50000, "Mi tienda");
  assert.match(link, /^https:\/\/wa\.me\/\?text=/);
});

test("buildWhatsAppLink falls back when the phone is invalid", () => {
  const link = buildWhatsAppLink("123", "Jorge", 50000, "Mi tienda");
  assert.match(link, /^https:\/\/wa\.me\/\?text=/);
});
