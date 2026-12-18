import { formatCOP } from "./money.ts";
import { NOMBRE_TIENDA_DEFAULT } from "./tienda.ts";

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

/**
 * Friendly collection message sent to the client. Uses the store's own
 * name when the owner has set one; falls back to "la tienda" when it's
 * still the untouched default ("Mi tienda") or empty.
 */
export function buildWhatsAppMessage(name: string, balance: number, tiendaNombre: string): string {
  const firstName = extractFirstName(name);
  const trimmedTienda = tiendaNombre.trim();
  const lugar = !trimmedTienda || trimmedTienda === NOMBRE_TIENDA_DEFAULT ? "la tienda" : trimmedTienda;
  return `Hola ${firstName}, ¿cómo va todo? Te recuerdo que en ${lugar} quedó un saldo de ${formatCOP(
    balance
  )}. Cuando puedas pasas. ¡Gracias!`;
}

/**
 * Builds a wa.me link. If there's no valid 10-digit phone, falls back to a
 * link with no fixed recipient so the user can still pick a contact.
 */
export function buildWhatsAppLink(
  phone: string | undefined,
  name: string,
  balance: number,
  tiendaNombre: string
): string {
  const message = buildWhatsAppMessage(name, balance, tiendaNombre);
  const encoded = encodeURIComponent(message);
  const digits = (phone ?? "").replace(/\D/g, "");

  if (digits.length === 10) {
    return `https://wa.me/57${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
