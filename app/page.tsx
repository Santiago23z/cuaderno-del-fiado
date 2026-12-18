"use client";

import { useMemo, useState } from "react";
import { useClientes } from "@/hooks/useClientes";
import { useTienda } from "@/hooks/useTienda";
import ClienteCard from "@/components/ClienteCard";
import ModalCliente from "@/components/ModalCliente";
import ModalNombreTienda from "@/components/ModalNombreTienda";
import EstadoVacio from "@/components/EstadoVacio";
import EtiquetaCuaderno from "@/components/EtiquetaCuaderno";
import { getTotalBalance, sortClientsByBalance } from "@/lib/balance";
import { formatCOP } from "@/lib/money";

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
  // Mientras el dueño escribe el nombre por primera vez, la etiqueta se
  // actualiza en vivo con cada letra; si todavía no ha escrito nada, se
  // queda en blanco esperando (ver EtiquetaCuaderno).
  const nombreEtiqueta = mostrarOnboarding ? draftNombre : nombre;

  if (!listo) {
    return (
      <div className="margen-cuaderno mx-auto flex w-full max-w-[30rem] flex-1 flex-col">
        <div className="pt-4">
          <EtiquetaCuaderno nombre="" />
        </div>
        <main className="flex flex-1 items-center justify-center py-6">
          <p className="text-ink-muted">Cargando tu cuaderno...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="margen-cuaderno mx-auto flex w-full max-w-[30rem] flex-1 flex-col">
      <div className="pt-4">
        <EtiquetaCuaderno nombre={nombreEtiqueta} onEditar={hasStoredName ? () => setNombreModalOpen(true) : undefined} />
      </div>

      <main className="flex flex-1 flex-col gap-6 py-6 pb-28">
        {clients.length > 0 && (
          <header className="flex items-center justify-between border-b-2 border-ink pb-3">
            <p className="text-sm text-ink-muted">Me deben</p>
            <p className="subrayado-doble font-hand text-5xl text-ink">{formatCOP(total)}</p>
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
            onGuardarNombre={(nuevoNombre) => setNombre(nuevoNombre)}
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
                className="min-h-11 w-full rounded-md border border-line bg-paper px-4 py-2 text-ink outline-none"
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

      {clients.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper">
          <div className="mx-auto max-w-[30rem] px-4 pt-3" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="flex min-h-11 w-full items-center justify-center rounded-md bg-ink px-4 py-3 font-medium text-paper-light transition-opacity hover:opacity-90 motion-reduce:transition-none"
            >
              Anotar cliente nuevo
            </button>
          </div>
        </div>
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
