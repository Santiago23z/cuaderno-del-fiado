"use client";

import { use, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useClientes } from "@/hooks/useClientes";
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

export default function ClienteDetallePage({ params }: ClienteDetallePageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { clients, ready, updateClient, deleteClient, addMovement } = useClientes();

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [panelType, setPanelType] = useState<MovementType | null>(null);

  const client = useMemo(() => clients.find((c) => c.id === id), [clients, id]);
  const balance = client ? getClientBalance(client) : 0;

  if (!ready) {
    return (
      <main className="mx-auto flex w-full max-w-md flex-1 items-center justify-center px-4 py-6">
        <p className="text-ink-muted">Cargando...</p>
      </main>
    );
  }

  if (!client) {
    return (
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-4 px-4 py-6 text-center">
        <p className="font-display text-3xl text-ink">Cliente no encontrado</p>
        <p className="text-ink-light">Puede que ya lo hayas eliminado.</p>
        <Link href="/" className="font-medium text-ink underline underline-offset-2">
          Volver al cuaderno
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 py-6">
      <Link href="/" className="text-sm font-medium text-ink-light hover:text-ink">
        ← Volver
      </Link>

      <header className="text-center">
        <p className="font-display text-3xl text-ink">{client.name}</p>
        <p className="mt-2 text-sm text-ink-muted">Saldo actual</p>
        <p className={`font-display text-6xl ${balance > 0 ? "text-fiado" : "text-abono"}`}>
          {formatCOP(balance)}
        </p>
      </header>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setPanelType("fiado")}
          className="flex min-h-11 flex-1 items-center justify-center rounded-xl bg-fiado px-4 py-3 font-medium text-paper-light transition-opacity hover:opacity-90 motion-reduce:transition-none"
        >
          Fiar
        </button>
        <button
          type="button"
          onClick={() => setPanelType("abono")}
          disabled={balance <= 0}
          title={balance <= 0 ? "Este cliente no tiene saldo pendiente" : undefined}
          className="flex min-h-11 flex-1 items-center justify-center rounded-xl bg-abono px-4 py-3 font-medium text-paper-light transition-opacity hover:opacity-90 disabled:opacity-40 motion-reduce:transition-none"
        >
          Abonar
        </button>
      </div>

      {balance > 0 ? (
        <BotonWhatsApp phone={client.phone} name={client.name} balance={balance} />
      ) : (
        <p className="text-center text-sm text-ink-muted">Este cliente no debe nada. ¡Al día!</p>
      )}

      <section>
        <h2 className="mb-3 font-display text-2xl text-ink">Historial</h2>
        <HistorialMovimientos movements={client.movements} />
      </section>

      <div className="mt-2 flex gap-3 border-t border-line/60 pt-4">
        <button
          type="button"
          onClick={() => setEditOpen(true)}
          className="flex min-h-11 flex-1 items-center justify-center rounded-xl border border-line px-4 py-3 font-medium text-ink transition-colors hover:bg-ink/5 motion-reduce:transition-none"
        >
          Editar cliente
        </button>
        <button
          type="button"
          onClick={() => setDeleteOpen(true)}
          className="flex min-h-11 flex-1 items-center justify-center rounded-xl border border-danger px-4 py-3 font-medium text-danger transition-colors hover:bg-danger/10 motion-reduce:transition-none"
        >
          Eliminar cliente
        </button>
      </div>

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
    </main>
  );
}
