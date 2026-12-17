import { formatCOP } from "./money.ts";

/** Friendly collection message sent to the client. */
export function buildWhatsAppMessage(name: string, balance: number): string {
  return `Hola ${name} 👋 Te escribo de la tienda para recordarte que tienes un saldo pendiente de ${formatCOP(
    balance
  )}. Cuando puedas, pasas. ¡Muchas gracias!`;
}

/**
 * Builds a wa.me link. If there's no valid 10-digit phone, falls back to a
 * link with no fixed recipient so the user can still pick a contact.
 */
export function buildWhatsAppLink(phone: string | undefined, name: string, balance: number): string {
  const message = buildWhatsAppMessage(name, balance);
  const encoded = encodeURIComponent(message);
  const digits = (phone ?? "").replace(/\D/g, "");

  if (digits.length === 10) {
    return `https://wa.me/57${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
