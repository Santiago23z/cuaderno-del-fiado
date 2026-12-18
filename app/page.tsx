"use client";

import { useMemo, useState } from "react";
import { useClientes } from "@/hooks/useClientes";
import { useTienda } from "@/hooks/useTienda";
import ClienteCard from "@/components/ClienteCard";
import ModalCliente from "@/components/ModalCliente";
import ModalNombreTienda from "@/components/ModalNombreTienda";
import EstadoVacio from "@/components/EstadoVacio";
import Letrero from "@/components/Letrero";
import Zocalo from "@/components/Zocalo";
import { getTotalBalance, sortClientsByBalance } from "@/lib/balance";
import { formatCOP } from "@/lib/money";
import { NOMBRE_TIENDA_DEFAULT } from "@/lib/tienda";

export default function HomePage() {
  const { clients, ready, addClient, loadExample } = useClientes();
  const { nombre, ready: tiendaReady, hasStoredName, setNombre } = useTienda();
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [nombreModalOpen, setNombreModalOpen] = useState(false);
  const [draftNombre, setDraftNombre] = useState("");

  const sorted = useMemo(() => sortClientsByBalance(clients), [clients]);
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return sorted;
    return sorted.filter((c) => c.name.toLowerCase().includes(query));
  }, [sorted, search]);
  const total = useMemo(() => getTotalBalance(clients), [clients]);

  const listo = ready && tiendaReady;
  const mostrarOnboarding = listo && !hasStoredName && clients.length === 0;
  const nombreLetrero = mostrarOnboarding ? draftNombre.trim() || NOMBRE_TIENDA_DEFAULT : nombre;

  if (!listo) {
    return (
      <div className="flex min-h-full flex-1 flex-col">
        <Letrero nombre={NOMBRE_TIENDA_DEFAULT} />
        <main className="mx-auto flex w-full max-w-[30rem] flex-1 items-center justify-center px-4 py-6">
          <p className="text-ink-muted">Cargando tu cuaderno...</p>
        </main>
        <Zocalo />
      </div>
    );
  }

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Letrero nombre={nombreLetrero} onEditar={() => setNombreModalOpen(true)} />

      <main className="mx-auto flex w-full max-w-[30rem] flex-1 flex-col gap-6 px-4 py-6 pb-40">
        {clients.length > 0 && (
          <header className="flex items-center justify-between border-b-2 border-black pb-3">
            <p className="text-base font-bold text-ink">Me deben</p>
            <p className="text-4xl font-bold tabular-nums text-fiado">{formatCOP(total)}</p>
          </header>
        )}

        {clients.length === 0 ? (
          <EstadoVacio
            hasStoredName={hasStoredName}
            onAddFirst={() => setModalOpen(true)}
            onLoadExample={() => {
              if (!hasStoredName) setNombre("Tienda La Esquina");
              loadExample();
            }}
            onPintarLetrero={(nuevoNombre) => setNombre(nuevoNombre)}
            onDraftChange={setDraftNombre}
          />
        ) : (
          <>
            <div>
              <label htmlFor="buscar-cliente" className="sr-only">
                Buscar cliente
              </label>
              <input
                id="buscar-cliente"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar cliente"
                className="min-h-11 w-full rounded border-2 border-black bg-paper px-4 py-2 text-ink outline-none"
              />
            </div>

            <ul className="flex flex-col">
              {filtered.length === 0 ? (
                <li className="py-6 text-center text-ink-muted">No encontramos a nadie con ese nombre.</li>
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
      </main>

      <Zocalo>
        {clients.length > 0 && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="flex min-h-11 w-full items-center justify-center rounded border-2 border-black bg-amarillo px-4 py-3 font-bold text-black transition-opacity hover:opacity-90 motion-reduce:transition-none"
          >
            Anotar cliente nuevo
          </button>
        )}
      </Zocalo>

      <ModalCliente
        open={modalOpen}
        mode="add"
        onClose={() => setModalOpen(false)}
        onSubmit={(data) => {
          addClient(data);
          setModalOpen(false);
        }}
      />

      <ModalNombreTienda
        open={nombreModalOpen}
        nombreActual={nombre}
        onClose={() => setNombreModalOpen(false)}
        onSubmit={(nuevoNombre) => {
          setNombre(nuevoNombre);
          setNombreModalOpen(false);
        }}
      />
    </div>
  );
}
