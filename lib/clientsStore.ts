import { loadClients, saveClients } from "./storage.ts";
import type { Client } from "./types.ts";

type Listener = () => void;

let cache: Client[] | null = null;
const listeners = new Set<Listener>();

function ensureCache(): Client[] {
  if (cache === null) {
    cache = loadClients();
  }
  return cache;
}

/** For React's useSyncExternalStore: registers a listener for store changes. */
export function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Client-side snapshot: always a real (possibly empty) array, loaded lazily once. */
export function getSnapshot(): Client[] | null {
  return ensureCache();
}

/** Server-render snapshot: `null` means "not loaded yet" (localStorage isn't available). */
export function getServerSnapshot(): Client[] | null {
  return null;
}

/** Replaces the whole client list, persists it, and notifies subscribers. */
export function replaceClients(next: Client[]): void {
  cache = next;
  saveClients(next);
  listeners.forEach((listener) => listener());
}

/** Current snapshot, usable from event handlers to build the next state. */
export function getCurrentClients(): Client[] {
  return ensureCache();
}
