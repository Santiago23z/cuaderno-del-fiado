import type { Client } from "./types";

export const STORAGE_KEY = "fiado:v1";

/**
 * Loads clients from localStorage. Never throws: if storage is unavailable
 * or corrupted, returns an empty list so the app keeps working in memory.
 */
export function loadClients(): Client[] {
  try {
    if (typeof window === "undefined") return [];
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Client[];
  } catch {
    return [];
  }
}

/**
 * Saves clients to localStorage. Never throws: if storage is unavailable
 * (private mode, quota exceeded, etc.), fails silently and the app keeps
 * working in memory for the rest of the session.
 */
export function saveClients(clients: Client[]): void {
  try {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
  } catch {
    // Storage not available: the app continues working in memory.
  }
}
