import { test } from "node:test";
import assert from "node:assert/strict";
import { formatCOP, parseAmountInput, formatAmountTyped } from "./money.ts";

test("formatCOP formats thousands with dots and no decimals", () => {
  assert.equal(formatCOP(125000), "$ 125.000");
  assert.equal(formatCOP(1000), "$ 1.000");
  assert.equal(formatCOP(0), "$ 0");
  assert.equal(formatCOP(999), "$ 999");
  assert.equal(formatCOP(1234567), "$ 1.234.567");
});

test("formatCOP keeps the negative sign", () => {
  assert.equal(formatCOP(-5000), "-$ 5.000");
});

test("formatCOP rounds decimals", () => {
  assert.equal(formatCOP(1500.6), "$ 1.501");
});

test("parseAmountInput turns typed text into an integer", () => {
  assert.equal(parseAmountInput("12.500"), 12500);
  assert.equal(parseAmountInput("12,500"), 12500);
  assert.equal(parseAmountInput("12500"), 12500);
  assert.equal(parseAmountInput("$ 12.500"), 12500);
});

test("parseAmountInput returns 0 for empty or invalid input", () => {
  assert.equal(parseAmountInput(""), 0);
  assert.equal(parseAmountInput("abc"), 0);
});

test("formatAmountTyped formats digits live as the user types", () => {
  assert.equal(formatAmountTyped("12500"), "12.500");
  assert.equal(formatAmountTyped("1"), "1");
  assert.equal(formatAmountTyped(""), "");
  assert.equal(formatAmountTyped("0012500"), "12.500");
});
