/**
 * Computes a responsive font-size (as a CSS `clamp()`) for the store name
 * painted on the hand-painted sign. Longer names (up to ~28 characters, the
 * max allowed) get progressively smaller type so the sign never overflows a
 * narrow (360px) screen, while short names stay big and bold like a real
 * rotulista's sign. `compact` is used for the smaller sign on the client
 * detail screen.
 */
export function getLetreroFontSize(nombre: string, compact = false): string {
  const length = Math.max(nombre.trim().length, 1);
  const minRem = compact ? 0.95 : 1.15;
  const maxRem = compact ? 1.5 : 2.5;
  // Names shorter than this keep the max size; every character past it
  // shaves a bit off, down to the minimum.
  const umbral = compact ? 14 : 9;
  const paso = compact ? 0.035 : 0.06;
  const ideal = Math.max(minRem, maxRem - Math.max(0, length - umbral) * paso);
  return `clamp(${minRem}rem, ${ideal.toFixed(2)}rem, ${maxRem}rem)`;
}
