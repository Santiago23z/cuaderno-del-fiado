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

  const lastFiadoText =
    daysAgo === null
      ? "Sin fiados todavía"
      : daysAgo === 0
        ? "Último fiado hoy"
        : `Último fiado hace ${daysAgo} día${daysAgo === 1 ? "" : "s"}`;

  return (
    <Link
      href={`/cliente/${client.id}`}
      className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-line bg-paper-light px-4 py-3 shadow-sm transition-colors hover:bg-paper motion-reduce:transition-none"
    >
      <div className="min-w-0">
        <p className="truncate font-medium text-ink">{client.name}</p>
        <p className="text-xs text-ink-muted">{lastFiadoText}</p>
      </div>
      <p className={`shrink-0 font-display text-2xl ${balance > 0 ? "text-fiado" : "text-abono"}`}>
        {formatCOP(balance)}
      </p>
    </Link>
  );
}
