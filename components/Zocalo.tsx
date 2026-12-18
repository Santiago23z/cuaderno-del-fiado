import type { ReactNode } from "react";
import Footer from "./Footer";

interface ZocaloProps {
  /** Page action rendered above the credit line, e.g. the "add client" button. */
  children?: ReactNode;
}

/**
 * Fixed bottom band of the "store facade": blue, with a red filete (thin
 * stripe) on top, like the baseboard painted on a tienda's wall. Always
 * carries the credit line; pages can add their own action above it.
 */
export default function Zocalo({ children }: ZocaloProps) {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-30 w-full border-t-4 border-fiado bg-azul">
      <div
        className="mx-auto flex max-w-[30rem] flex-col gap-2 px-4 pt-3"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        {children}
        <Footer />
      </div>
    </footer>
  );
}
