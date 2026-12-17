"use client";

import Modal from "./Modal";

interface ModalConfirmarEliminarProps {
  open: boolean;
  clientName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ModalConfirmarEliminar({
  open,
  clientName,
  onCancel,
  onConfirm,
}: ModalConfirmarEliminarProps) {
  return (
    <Modal open={open} title="¿Eliminar cliente?" onClose={onCancel}>
      <p className="mb-5 text-ink-light">
        Vas a borrar a <span className="font-medium text-ink">{clientName}</span> y todo su historial de
        fiados y abonos. Esta acción no se puede deshacer.
      </p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex min-h-11 flex-1 items-center justify-center rounded-md border border-line px-4 py-3 font-medium text-ink transition-colors hover:bg-ink/5 motion-reduce:transition-none"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="flex min-h-11 flex-1 items-center justify-center rounded-md bg-danger px-4 py-3 font-medium text-paper-light transition-opacity hover:opacity-90 motion-reduce:transition-none"
        >
          Eliminar
        </button>
      </div>
    </Modal>
  );
}
