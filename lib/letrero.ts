/**
 * Estimated width of an average Patrick Hand character, relative to its own
 * font-size. Not used to size the text anymore (see `getLetreroFontSize`
 * below): the name wraps to as many lines as it needs inside the "etiqueta"
 * label, so overflow is never a single-line problem. Kept as a documented
 * constant so tests can reason about (and guard) the worst case: that no
 * single character, at the biggest size bucket can give, is ever wider than
 * the label's own column on the narrowest supported phone (320px).
 */
export const CHAR_WIDTH_EM = 0.6;

/**
 * Computes a responsive font-size for the store name written on the
 * notebook-cover label (`EtiquetaCuaderno`). Short names get to be big and
 * confident (close to the real cover-label lettering); longer names (up to
 * the 28-character max) step down to a smaller size and simply wrap onto a
 * second line, the same way a kid writing on a real label would start
 * smaller once "Matemáticas" doesn't fit on one line. `compact` is unused
 * here: the client-detail screen uses a smaller, fixed, single-line size
 * instead (see `app/cliente/[id]/page.tsx`), since that header never needs
 * to be the protagonist of the screen.
 */
export function getLetreroFontSize(nombre: string): string {
  const length = Math.max(nombre.trim().length, 1);
  if (length <= 12) return "clamp(2.25rem, 9vw, 3rem)";
  if (length <= 20) return "clamp(1.75rem, 7vw, 2.5rem)";
  return "clamp(1.375rem, 6vw, 2.125rem)";
}
