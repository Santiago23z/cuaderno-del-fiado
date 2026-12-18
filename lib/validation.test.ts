import { test } from "node:test";
import assert from "node:assert/strict";
import {
  isValidColombianPhone,
  validateClientName,
  validatePhone,
  validateFiado,
  validateAbono,
  validateNombreTienda,
} from "./validation.ts";

test("isValidColombianPhone accepts exactly 10 digits", () => {
  assert.equal(isValidColombianPhone("3001234567"), true);
  assert.equal(isValidColombianPhone("300 123 4567"), true);
  assert.equal(isValidColombianPhone("300123456"), false);
  assert.equal(isValidColombianPhone("30012345678"), false);
  assert.equal(isValidColombianPhone("abcdefghij"), false);
});

test("validateClientName requires a non-empty name", () => {
  assert.equal(validateClientName("Ana").valid, true);
  assert.equal(validateClientName("   ").valid, false);
  assert.equal(validateClientName("").valid, false);
});

test("validatePhone is optional but must be valid when present", () => {
  assert.equal(validatePhone("").valid, true);
  assert.equal(validatePhone("3001234567").valid, true);
  assert.equal(validatePhone("123").valid, false);
});

test("validateFiado requires a positive amount", () => {
  assert.equal(validateFiado(10000).valid, true);
  assert.equal(validateFiado(0).valid, false);
  assert.equal(validateFiado(-100).valid, false);
});

test("validateAbono rejects amounts that would leave a negative balance", () => {
  assert.equal(validateAbono(10000, 5000).valid, true);
  assert.equal(validateAbono(10000, 10000).valid, true);
  assert.equal(validateAbono(10000, 10001).valid, false);
  assert.equal(validateAbono(10000, 0).valid, false);
});

test("validateNombreTienda requires a non-empty name", () => {
  assert.equal(validateNombreTienda("Tienda La Esquina").valid, true);
  assert.equal(validateNombreTienda("   ").valid, false);
  assert.equal(validateNombreTienda("").valid, false);
});

test("validateNombreTienda rejects names longer than 28 characters", () => {
  assert.equal(validateNombreTienda("A".repeat(28)).valid, true);
  assert.equal(validateNombreTienda("A".repeat(29)).valid, false);
});
