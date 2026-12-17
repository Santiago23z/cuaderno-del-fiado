import { test } from "node:test";
import assert from "node:assert/strict";
import { getClientBalance, getTotalBalance, sortClientsByBalance } from "./balance.ts";
import type { Client } from "./types.ts";

function client(id: string, name: string, movements: Client["movements"]): Client {
  return { id, name, movements };
}

test("getClientBalance sums fiados and subtracts abonos", () => {
  const c = client("1", "Ana", [
    { id: "a", type: "fiado", amount: 10000, date: "2025-01-01" },
    { id: "b", type: "fiado", amount: 5000, date: "2025-01-02" },
    { id: "c", type: "abono", amount: 4000, date: "2025-01-03" },
  ]);
  assert.equal(getClientBalance(c), 11000);
});

test("getClientBalance is 0 for a client with no movements", () => {
  assert.equal(getClientBalance(client("1", "Ana", [])), 0);
});

test("getTotalBalance sums every client's balance", () => {
  const clients = [
    client("1", "Ana", [{ id: "a", type: "fiado", amount: 10000, date: "2025-01-01" }]),
    client("2", "Luis", [{ id: "b", type: "fiado", amount: 5000, date: "2025-01-01" }]),
  ];
  assert.equal(getTotalBalance(clients), 15000);
});

test("sortClientsByBalance orders from highest to lowest debt without mutating the input", () => {
  const clients = [
    client("1", "Ana", [{ id: "a", type: "fiado", amount: 5000, date: "2025-01-01" }]),
    client("2", "Luis", [{ id: "b", type: "fiado", amount: 20000, date: "2025-01-01" }]),
    client("3", "Camilo", [{ id: "c", type: "fiado", amount: 10000, date: "2025-01-01" }]),
  ];
  const sorted = sortClientsByBalance(clients);
  assert.deepEqual(
    sorted.map((c) => c.name),
    ["Luis", "Camilo", "Ana"]
  );
  assert.equal(clients[0].name, "Ana"); // original array untouched
});
