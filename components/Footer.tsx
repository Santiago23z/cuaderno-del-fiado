/** Credit line, meant to live inside the blue `Zocalo` band (white text). */
export default function Footer() {
  return (
    <p className="pb-1 text-center text-xs text-white/90">
      Hecho por{" "}
      <a
        href="https://x.com/santizapatadev"
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 hover:text-white"
      >
        Santiago Zapata
      </a>
      . Día 1 de 30.{" "}
      <a
        href="https://github.com/Santiago23z/cuaderno-del-fiado"
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 hover:text-white"
      >
        Código
      </a>
    </p>
  );
}
