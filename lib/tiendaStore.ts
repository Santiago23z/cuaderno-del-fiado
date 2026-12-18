import { loadNombreTienda, saveNombreTienda } from "./tienda.ts";

type Listener = () => void;

interface TiendaSnapshot {
  /** `null` means nothing has been saved yet (first-time visit). */
  nombre: string | null;
}

let cache: TiendaSnapshot | null = null;
const listeners = new Set<Listener>();

function ensureCache(): TiendaSnapshot {
  if (cache === null) {
    cache = { nombre: loadNombreTienda() };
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

/** Client-side snapshot: loaded lazily once, same reference until it changes. */
export function getSnapshot(): TiendaSnapshot {
  return ensureCache();
}

/** Server-render snapshot: `null` means "not loaded yet" (localStorage isn't available). */
export function getServerSnapshot(): TiendaSnapshot | null {
  return null;
}

/** Sets the store name, persists it, and notifies subscribers. No-op for a blank name. */
export function setNombreTienda(nombre: string): void {
  const trimmed = nombre.trim();
  if (!trimmed) return;
  cache = { nombre: trimmed };
  saveNombreTienda(trimmed);
  listeners.forEach((listener) => listener());
}
