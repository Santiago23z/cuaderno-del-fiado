"use client";

import Modal from "./Modal";
import FormularioCliente from "./FormularioCliente";
import type { ClienteFormData } from "@/hooks/useClientes";

interface ModalClienteProps {
  open: boolean;
  mode: "add" | "edit";
  initialData?: ClienteFormData;
  onClose: () => void;
  onSubmit: (data: ClienteFormData) => void;
}

export default function ModalCliente({ open, mode, initialData, onClose, onSubmit }: ModalClienteProps) {
  return (
    <Modal open={open} title={mode === "add" ? "Nuevo cliente" : "Editar cliente"} onClose={onClose}>
      <FormularioCliente mode={mode} initialData={initialData} onSubmit={onSubmit} />
    </Modal>
  );
}
