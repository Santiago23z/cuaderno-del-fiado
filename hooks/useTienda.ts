"use client";

import { useCallback, useSyncExternalStore } from "react";
import { subscribe, getSnapshot, getServerSnapshot, setNombreTienda } from "@/lib/tiendaStore";
import { NOMBRE_TIENDA_DEFAULT } from "@/lib/tienda";

/**
 * Syncs React state with the localStorage-backed store name via
 * useSyncExternalStore, the same pattern `useClientes` uses. `ready` is
 * false until the client snapshot has been loaded. `hasStoredName` tells a
 * first-time visit (nothing saved yet, `nombre` falls back to the default)
 * apart from someone who already named their store.
 */
export function useTienda() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const ready = snapshot !== null;
  const hasStoredName = ready && snapshot.nombre !== null;
  const nombre = snapshot?.nombre ?? NOMBRE_TIENDA_DEFAULT;

  const setNombre = useCallback((nuevoNombre: string) => {
    setNombreTienda(nuevoNombre);
  }, []);

  return { nombre, ready, hasStoredName, setNombre };
}
