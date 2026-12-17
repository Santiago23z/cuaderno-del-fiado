import type { Client } from "./types";

const MS_PER_DAY = 1000 * 60 * 60 * 24;

/** Whole number of days between `from` and `now` (never negative). */
export function daysSince(from: Date | string, now: Date = new Date()): number {
  const fromDate = typeof from === "string" ? new Date(from) : from;
  const diff = now.getTime() - fromDate.getTime();
  return Math.max(0, Math.floor(diff / MS_PER_DAY));
}

/**
 * Days since the client's most recent "fiado" (debt) movement.
 * Returns null when the client has never been fiado.
 */
export function getLastFiadoDaysAgo(client: Pick<Client, "movements">, now: Date = new Date()): number | null {
  const fiados = client.movements.filter((m) => m.type === "fiado");
  if (fiados.length === 0) return null;
  const last = fiados.reduce((latest, m) => (new Date(m.date) > new Date(latest.date) ? m : latest));
  return daysSince(last.date, now);
}

/** Formats an ISO date as "17 dic 2025" (es-CO). */
export function formatDateEs(iso: string): string {
  return new Intl.DateTimeFormat("es-CO", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}
