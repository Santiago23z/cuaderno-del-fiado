"use client";

import { use, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useClientes } from "@/hooks/useClientes";
import { useTienda } from "@/hooks/useTienda";
import ModalCliente from "@/components/ModalCliente";
import ModalConfirmarEliminar from "@/components/ModalConfirmarEliminar";
import PanelMovimiento from "@/components/PanelMovimiento";
import HistorialMovimientos from "@/components/HistorialMovimientos";
import BotonWhatsApp from "@/components/BotonWhatsApp";
import { getClientBalance } from "@/lib/balance";
import { formatCOP } from "@/lib/money";
import type { MovementType } from "@/lib/types";

interface ClienteDetallePageProps {
  params: Promise<{ id: string }>;
}

/** Compact one-line header for this screen: a "Volver" link plus the store
 * name, small, in Patrick Hand. The big "etiqueta" label is only on the
 * home screen; here the client is the protagonist. */
function EncabezadoCompacto({ nombreTienda }: { nombreTienda: string }) {
  return (
    <div className="flex min-h-11 items-center justify-between gap-3 border-b border-line py-3">
      <Link href="/" className="flex min-h-11 items-center text-sm font-medium text-ink-light hover:text-ink">
        Volver
      </Link>
      {nombreTienda.trim() && (
        <p className="truncate font-hand text-lg text-ink">{nombreTienda}</p>
      )}
    </div>
  );
}

export default function ClienteDetallePage({ params }: ClienteDetallePageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { clients, ready, updateClient, deleteClient, addMovement } = useClientes();
  const { nombre: nombreTienda, ready: tiendaReady } = useTienda();

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [panelType, setPanelType] = useState<MovementType | null>(null);
  const [justPaid, setJustPaid] = useState(false);

  const client = useMemo(() => clients.find((c) => c.id === id), [clients, id]);
  const balance = client ? getClientBalance(client) : 0;
  const pagado = balance <= 0;

  // Dispara la raya de "pagado" solo en la transición de deber algo a quedar
  // en ceros, no en cada render ni al recargar la página con saldo ya en 0.
  const prevBalanceRef = useRef<number | null>(null);
  useEffect(() => {
    if (!client) return;
    const prevBalance = prevBalanceRef.current;
    if (prevBalance !== null && prevBalance > 0 && balance === 0) {
      setJustPaid(true);
    }
    prevBalanceRef.current = balance;
  }, [balance, client]);

  if (!ready || !tiendaReady) {
    return (
      <div className="margen-cuaderno mx-auto flex w-full max-w-[30rem] flex-1 flex-col">
        <EncabezadoCompacto nombreTienda={nombreTienda} />
        <main className="flex flex-1 items-center justify-center py-6">
          <p className="text-ink-muted">Cargando...</p>
        </main>
      </div>
    );
  }

  if (!client) {
    return (
      <div className="margen-cuaderno mx-auto flex w-full max-w-[30rem] flex-1 flex-col">
        <EncabezadoCompacto nombreTienda={nombreTienda} />
        <main className="flex flex-1 flex-col items-center justify-center gap-4 py-6 text-center">
          <p className="text-xl font-bold text-ink">No encontramos a este cliente</p>
          <p className="text-ink-light">Puede que ya lo hayas eliminado.</p>
          <Link href="/" className="font-medium text-ink underline underline-offset-2">
            Volver al cuaderno
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="margen-cuaderno mx-auto flex w-full max-w-[30rem] flex-1 flex-col">
      <EncabezadoCompacto nombreTienda={nombreTienda} />

      <main className="flex flex-1 flex-col gap-6 py-6">
        <header>
          <p
            className={`font-hand text-3xl text-ink ${pagado ? "raya-pagado inline-block" : ""}`}
            data-animar={pagado && justPaid ? "true" : undefined}
          >
            {client.name}
          </p>
          {pagado ? (
            <p className="mt-2 text-sm font-medium text-abono">Pagado</p>
          ) : (
            <>
              <p className="mt-2 text-sm text-ink-muted">Debe</p>
              <p className="font-hand text-5xl text-fiado">{formatCOP(balance)}</p>
            </>
          )}
        </header>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setPanelType("fiado")}
            className="flex min-h-11 flex-1 items-center justify-center rounded-md bg-fiado px-4 py-3 font-medium text-paper-light transition-opacity hover:opacity-90 motion-reduce:transition-none"
          >
            Fiar
          </button>
          <button
            type="button"
            onClick={() => setPanelType("abono")}
            disabled={balance <= 0}
            title={balance <= 0 ? "Este cliente no tiene saldo pendiente" : undefined}
            className="flex min-h-11 flex-1 items-center justify-center rounded-md bg-abono px-4 py-3 font-medium text-paper-light transition-opacity hover:opacity-90 disabled:opacity-40 motion-reduce:transition-none"
          >
            Abonar
          </button>
        </div>

        {!pagado && (
          <BotonWhatsApp phone={client.phone} name={client.name} balance={balance} tiendaNombre={nombreTienda} />
        )}

        <section>
          <h2 className="mb-3 text-lg font-bold text-ink">Historial</h2>
          <HistorialMovimientos movements={client.movements} />
        </section>

        <div className="mt-2 flex justify-between gap-3 border-t border-line pt-4 text-sm">
          <button type="button" onClick={() => setEditOpen(true)} className="font-medium text-ink underline underline-offset-2">
            Editar cliente
          </button>
          <button
            type="button"
            onClick={() => setDeleteOpen(true)}
            className="font-medium text-danger underline underline-offset-2"
          >
            Eliminar cliente
          </button>
        </div>
      </main>

      <ModalCliente
        open={editOpen}
        mode="edit"
        initialData={{ name: client.name, phone: client.phone }}
        onClose={() => setEditOpen(false)}
        onSubmit={(data) => {
          updateClient(client.id, data);
          setEditOpen(false);
        }}
      />

      <ModalConfirmarEliminar
        open={deleteOpen}
        clientName={client.name}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={() => {
          deleteClient(client.id);
          router.push("/");
        }}
      />

      <PanelMovimiento
        open={panelType !== null}
        type={panelType ?? "fiado"}
        balance={balance}
        onClose={() => setPanelType(null)}
        onSubmit={(amount, note) => {
          if (panelType) addMovement(client.id, panelType, amount, note);
          setPanelType(null);
        }}
      />
    </div>
  );
}
