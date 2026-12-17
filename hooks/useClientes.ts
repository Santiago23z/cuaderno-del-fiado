"use client";

import { useCallback, useSyncExternalStore } from "react";
import { generateId } from "@/lib/id";
import { createExampleClients } from "@/lib/seed";
import { getCurrentClients, getServerSnapshot, getSnapshot, replaceClients, subscribe } from "@/lib/clientsStore";
import type { Client, MovementType } from "@/lib/types";

export interface ClienteFormData {
  name: string;
  phone?: string;
}

/**
 * Syncs React state with the localStorage-backed client list via
 * useSyncExternalStore (the recommended way to read an external, browser-only
 * store without mismatching the server render). `ready` is false until the
 * client snapshot has been loaded.
 */
export function useClientes() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const ready = snapshot !== null;
  const clients = snapshot ?? [];

  const addClient = useCallback((data: ClienteFormData): Client => {
    const newClient: Client = {
      id: generateId(),
      name: data.name.trim(),
      phone: data.phone?.trim() || undefined,
      movements: [],
    };
    replaceClients([...getCurrentClients(), newClient]);
    return newClient;
  }, []);

  const updateClient = useCallback((id: string, data: ClienteFormData) => {
    const next = getCurrentClients().map((c) =>
      c.id === id ? { ...c, name: data.name.trim(), phone: data.phone?.trim() || undefined } : c
    );
    replaceClients(next);
  }, []);

  const deleteClient = useCallback((id: string) => {
    replaceClients(getCurrentClients().filter((c) => c.id !== id));
  }, []);

  const addMovement = useCallback((clientId: string, type: MovementType, amount: number, note?: string) => {
    const next = getCurrentClients().map((c) =>
      c.id === clientId
        ? {
            ...c,
            movements: [
              ...c.movements,
              {
                id: generateId(),
                type,
                amount,
                note: note?.trim() || undefined,
                date: new Date().toISOString(),
              },
            ],
          }
        : c
    );
    replaceClients(next);
  }, []);

  const loadExample = useCallback(() => {
    replaceClients(createExampleClients());
  }, []);

  return { clients, ready, addClient, updateClient, deleteClient, addMovement, loadExample };
}
