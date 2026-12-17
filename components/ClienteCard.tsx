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
      className="flex min-h-11 items-center justify-between gap-3 border-b border-line py-3 last:border-b-0"
    >
      <div className="min-w-0">
        <p className={`truncate font-hand text-xl text-ink ${pagado ? "raya-pagado inline-block" : ""}`}>
          {client.name}
        </p>
        <p className={`text-xs ${pagado ? "font-medium text-abono" : "text-ink-muted"}`}>
          {pagado ? "Pagado" : lastFiadoText}
        </p>
      </div>
      <p
        className={`shrink-0 font-hand text-2xl ${
          pagado ? "raya-pagado inline-block text-ink-muted" : "text-fiado"
        }`}
      >
        {formatCOP(balance)}
      </p>
    </Link>
  );
}
