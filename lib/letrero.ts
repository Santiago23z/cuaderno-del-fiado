/**
 * Estimated width of an average uppercase Bungee character, relative to its
 * own font-size (Bungee is a bold, blocky display face, noticeably wider
 * than a regular sans-serif). Deliberately generous (wider than the real
 * average) so the computed size errs on the side of not overflowing a
 * 320px phone, the narrowest screen this app supports, even for the
 * longest allowed store name (28 characters). Exported so tests can check
 * the no-overflow guarantee against the same assumption the sizing uses.
 */
export const CHAR_WIDTH_EM = 0.65;

function clampFontSize(length: number, fillFraction: number, minRem: number, maxRem: number): string {
  // `cqw` ties the size to the sign's own container width (declared with
  // `container-type: inline-size` in Letrero.tsx), not the viewport. That
  // way the name keeps filling the same share of the sign at every screen
  // size, and stops growing once the sign's own max-width is reached,
  // instead of overflowing it the way a `vw`-based size would past that
  // point.
  const idealCqw = (fillFraction * 100) / (length * CHAR_WIDTH_EM);
  return `clamp(${minRem}rem, ${idealCqw.toFixed(2)}cqw, ${maxRem}rem)`;
}

/**
 * Computes a responsive font-size for the store name painted on the
 * hand-painted sign. The name is the protagonist of the sign: it should
 * fill most of the sign's available width (like a real rotulista would
 * paint it), up to a reasonable letter-height cap on big screens. Longer
 * names (up to ~28 characters, the max allowed) get progressively smaller
 * type so the sign never overflows a narrow (320px) screen. `compact` is
 * used for the smaller, lower-key sign on the client detail screen.
 */
export function getLetreroFontSize(nombre: string, compact = false): string {
  const length = Math.max(nombre.trim().length, 1);
  return compact
    ? clampFontSize(length, 0.55, 0.7, 3) // letrero bajo: tope de letra ~3rem (~51px)
    : clampFontSize(length, 0.85, 0.85, 7); // letrero principal: tope de letra ~7rem (~120px)
}
