import { formatCOP } from "@/lib/money";
import { formatDateEs } from "@/lib/dates";
import type { Movement } from "@/lib/types";

interface HistorialMovimientosProps {
  movements: Movement[];
}

export default function HistorialMovimientos({ movements }: HistorialMovimientosProps) {
  if (movements.length === 0) {
    return <p className="text-center text-ink-muted">Todavía no hay movimientos.</p>;
  }

  const sorted = [...movements].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <ul className="flex flex-col gap-2">
      {sorted.map((m) => (
        <li
          key={m.id}
          className="flex items-center justify-between gap-3 rounded-xl border border-line bg-paper-light px-4 py-3"
        >
          <div>
            <p className={`font-medium ${m.type === "fiado" ? "text-fiado-dark" : "text-abono-dark"}`}>
              {m.type === "fiado" ? "Fiado" : "Abono"}
            </p>
            <p className="text-xs text-ink-muted">{formatDateEs(m.date)}</p>
            {m.note && <p className="mt-1 text-sm text-ink-light">{m.note}</p>}
          </div>
          <p className={`font-display text-2xl whitespace-nowrap ${m.type === "fiado" ? "text-fiado" : "text-abono"}`}>
            {m.type === "fiado" ? "+" : "-"} {formatCOP(m.amount)}
          </p>
        </li>
      ))}
    </ul>
  );
}
