"use client";

import { useMemo, useState } from "react";
import { useClientes } from "@/hooks/useClientes";
import ClienteCard from "@/components/ClienteCard";
import ModalCliente from "@/components/ModalCliente";
import EstadoVacio from "@/components/EstadoVacio";
import { getTotalBalance, sortClientsByBalance } from "@/lib/balance";
import { formatCOP } from "@/lib/money";

export default function HomePage() {
  const { clients, ready, addClient, loadExample } = useClientes();
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const sorted = useMemo(() => sortClientsByBalance(clients), [clients]);
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return sorted;
    return sorted.filter((c) => c.name.toLowerCase().includes(query));
  }, [sorted, search]);
  const total = useMemo(() => getTotalBalance(clients), [clients]);

  if (!ready) {
    return (
      <main className="mx-auto flex w-full max-w-md flex-1 items-center justify-center px-4 py-6">
        <p className="text-ink-muted">Cargando tu cuaderno...</p>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 py-6">
      <header className="text-center">
        <p className="font-display text-xl text-ink-light">El cuaderno del fiado</p>
        <p className="mt-2 text-sm text-ink-muted">Te deben</p>
        <p className="font-display text-6xl text-ink">{formatCOP(total)}</p>
      </header>

      {clients.length === 0 ? (
        <EstadoVacio onAddFirst={() => setModalOpen(true)} onLoadExample={loadExample} />
      ) : (
        <>
          <div className="flex flex-col gap-3">
            <label htmlFor="buscar-cliente" className="sr-only">
              Buscar cliente
            </label>
            <input
              id="buscar-cliente"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar cliente..."
              className="min-h-11 w-full rounded-xl border border-line bg-paper-light px-4 py-2 text-ink outline-none focus:border-ink-light"
            />
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="flex min-h-11 items-center justify-center rounded-xl bg-ink px-4 py-3 font-medium text-paper-light transition-opacity hover:opacity-90 motion-reduce:transition-none"
            >
              + Cliente
            </button>
          </div>

          <ul className="flex flex-col gap-3">
            {filtered.length === 0 ? (
              <li className="text-center text-ink-muted">No encontramos a nadie con ese nombre.</li>
            ) : (
              filtered.map((c) => (
                <li key={c.id}>
                  <ClienteCard client={c} />
                </li>
              ))
            )}
          </ul>
        </>
      )}

      <ModalCliente
        open={modalOpen}
        mode="add"
        onClose={() => setModalOpen(false)}
        onSubmit={(data) => {
          addClient(data);
          setModalOpen(false);
        }}
      />
    </main>
  );
}
