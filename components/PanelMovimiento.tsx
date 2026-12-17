"use client";

import Modal from "./Modal";
import FormularioMovimiento from "./FormularioMovimiento";
import type { MovementType } from "@/lib/types";

interface PanelMovimientoProps {
  open: boolean;
  type: MovementType;
  /** Current balance of the client, used to validate abonos. */
  balance: number;
  onClose: () => void;
  onSubmit: (amount: number, note?: string) => void;
}

export default function PanelMovimiento({ open, type, balance, onClose, onSubmit }: PanelMovimientoProps) {
  return (
    <Modal open={open} title={type === "fiado" ? "Fiar" : "Abonar"} onClose={onClose}>
      <FormularioMovimiento type={type} balance={balance} onSubmit={onSubmit} />
    </Modal>
  );
}
