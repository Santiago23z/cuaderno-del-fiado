import type { Client } from "./types";

/** Current balance of a single client: sum of fiados minus sum of abonos. */
export function getClientBalance(client: Pick<Client, "movements">): number {
  return client.movements.reduce((sum, m) => {
    return m.type === "fiado" ? sum + m.amount : sum - m.amount;
  }, 0);
}

/** Total owed across every client. */
export function getTotalBalance(clients: Client[]): number {
  return clients.reduce((sum, c) => sum + getClientBalance(c), 0);
}

/** New array with clients sorted by balance, highest debt first. */
export function sortClientsByBalance(clients: Client[]): Client[] {
  return [...clients].sort((a, b) => getClientBalance(b) - getClientBalance(a));
}
