import { formatCOP } from "./money.ts";

/**
 * Gets the name to greet the client by: just the first name ("María Pérez"
 * -> "María"), except when the name starts with "Don"/"Doña", which stays
 * together with the next word ("Don Jorge" -> "Don Jorge"). A one-word name
 * is returned as-is.
 */
export function extractFirstName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return fullName.trim();

  const [first, second] = parts;
  if (second && /^(don|doña)$/i.test(first)) {
    return `${first} ${second}`;
  }
  return first;
}

/** Friendly collection message sent to the client. */
export function buildWhatsAppMessage(name: string, balance: number): string {
  const firstName = extractFirstName(name);
  return `Hola ${firstName}, ¿cómo va todo? Te recuerdo que en la tienda quedó un saldo de ${formatCOP(
    balance
  )}. Cuando puedas pasas. ¡Gracias!`;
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
