export const TIENDA_STORAGE_KEY = "fiado:tienda";

/** Default store name, shown until the owner paints their own sign. */
export const NOMBRE_TIENDA_DEFAULT = "Mi tienda";

/**
 * Loads the saved store name from localStorage. Returns `null` (not the
 * default) when nothing has been saved yet, so callers can tell a
 * first-time visit apart from someone who saved "Mi tienda" on purpose.
 * Never throws: if storage is unavailable or corrupted, treats it as
 * "nothing saved" so the app keeps working in memory.
 */
export function loadNombreTienda(): string | null {
  try {
    if (typeof window === "undefined") return null;
    const raw = window.localStorage.getItem(TIENDA_STORAGE_KEY);
    return raw && raw.trim() ? raw : null;
  } catch {
    return null;
  }
}

/**
 * Saves the store name to localStorage. Never throws: if storage is
 * unavailable (private mode, quota exceeded, etc.), fails silently and the
 * app keeps working in memory for the rest of the session.
 */
export function saveNombreTienda(nombre: string): void {
  try {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(TIENDA_STORAGE_KEY, nombre);
  } catch {
    // Storage not available: the app continues working in memory.
  }
}
