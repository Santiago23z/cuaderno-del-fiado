import Link from "next/link";
import { getClientBalance } from "@/lib/balance";
import { getLastFiadoDaysAgo } from "@/lib/dates";
import { formatCOP } from "@/lib/money";
import type { Client } from "@/lib/types";

interface ClienteCardProps {
  client: Client;
}

export default function ClienteCard({ client }: ClienteCardProps) {
  const balance = getClientBalance(client);
  const daysAgo = getLastFiadoDaysAgo(client);
  const pagado = balance <= 0;

  const lastFiadoText =
    daysAgo === null
      ? "Sin fiados todavía"
      : daysAgo === 0
        ? "Último fiado hoy"
        : `Último fiado hace ${daysAgo} día${daysAgo === 1 ? "" : "s"}`;

  return (
    <Link
      href={`/cliente/${client.id}`}
      className="flex min-h-11 items-start justify-between gap-3 border-b border-line py-3 last:border-b-0"
    >
      <div className="min-w-0 pt-0.5">
        <p className={`truncate text-lg font-bold text-ink ${pagado ? "raya-pagado inline-block" : ""}`}>
          {client.name}
        </p>
        {!pagado && <p className="mt-0.5 text-sm text-ink-muted">{lastFiadoText}</p>}
      </div>
      <p className={`shrink-0 pt-0.5 text-lg font-bold tabular-nums ${pagado ? "text-abono" : "text-fiado"}`}>
        {pagado ? "Pagado" : formatCOP(balance)}
      </p>
    </Link>
  );
}
