import { test } from "node:test";
import assert from "node:assert/strict";
import { daysSince, getLastFiadoDaysAgo, formatDateEs } from "./dates.ts";
import type { Client } from "./types.ts";

test("daysSince counts whole days between two dates", () => {
  const now = new Date("2025-12-17T12:00:00.000Z");
  assert.equal(daysSince("2025-12-10T12:00:00.000Z", now), 7);
  assert.equal(daysSince("2025-12-17T06:00:00.000Z", now), 0);
});

test("daysSince never returns a negative number", () => {
  const now = new Date("2025-12-17T12:00:00.000Z");
  assert.equal(daysSince("2025-12-20T12:00:00.000Z", now), 0);
});

test("getLastFiadoDaysAgo returns null when there are no fiados", () => {
  const client: Pick<Client, "movements"> = {
    movements: [{ id: "1", type: "abono", amount: 1000, date: "2025-12-10T00:00:00.000Z" }],
  };
  assert.equal(getLastFiadoDaysAgo(client), null);
});

test("getLastFiadoDaysAgo uses the most recent fiado movement", () => {
  const now = new Date("2025-12-17T00:00:00.000Z");
  const client: Pick<Client, "movements"> = {
    movements: [
      { id: "1", type: "fiado", amount: 1000, date: "2025-12-10T00:00:00.000Z" },
      { id: "2", type: "fiado", amount: 2000, date: "2025-12-15T00:00:00.000Z" },
      { id: "3", type: "abono", amount: 500, date: "2025-12-16T00:00:00.000Z" },
    ],
  };
  assert.equal(getLastFiadoDaysAgo(client, now), 2);
});

test("formatDateEs formats an ISO date in Spanish (Colombia)", () => {
  const formatted = formatDateEs("2025-12-17T00:00:00.000Z");
  assert.match(formatted, /dic/);
  assert.match(formatted, /2025/);
});
