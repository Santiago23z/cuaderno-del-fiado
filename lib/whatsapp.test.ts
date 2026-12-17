import { test } from "node:test";
import assert from "node:assert/strict";
import { buildWhatsAppMessage, buildWhatsAppLink } from "./whatsapp.ts";

test("buildWhatsAppMessage includes the name and formatted balance", () => {
  const message = buildWhatsAppMessage("Jorge", 50000);
  assert.match(message, /Jorge/);
  assert.match(message, /\$ 50\.000/);
});

test("buildWhatsAppLink uses the +57 prefix when there's a valid phone", () => {
  const link = buildWhatsAppLink("3001234567", "Jorge", 50000);
  assert.match(link, /^https:\/\/wa\.me\/573001234567\?text=/);
});

test("buildWhatsAppLink falls back to no recipient when there's no phone", () => {
  const link = buildWhatsAppLink(undefined, "Jorge", 50000);
  assert.match(link, /^https:\/\/wa\.me\/\?text=/);
});

test("buildWhatsAppLink falls back when the phone is invalid", () => {
  const link = buildWhatsAppLink("123", "Jorge", 50000);
  assert.match(link, /^https:\/\/wa\.me\/\?text=/);
});
