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
    <ul className="flex flex-col">
      {sorted.map((m) => (
        <li key={m.id} className="flex items-center justify-between gap-3 border-b border-line py-3 last:border-b-0">
          <div className="min-w-0">
            <p className="text-xs text-ink-muted">{formatDateEs(m.date)}</p>
            {m.note && <p className="mt-0.5 truncate text-sm text-ink-light">{m.note}</p>}
          </div>
          <p
            className={`shrink-0 whitespace-nowrap text-lg font-bold tabular-nums ${
              m.type === "fiado" ? "text-fiado" : "text-abono"
            }`}
          >
            {m.type === "fiado" ? "+" : "−"} {formatCOP(m.amount)}
          </p>
        </li>
      ))}
    </ul>
  );
}
