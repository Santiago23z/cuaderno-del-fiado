export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line px-4 py-4 text-center text-xs text-ink-muted">
      <p>
        Hecho por{" "}
        <a
          href="https://x.com/santizapatadev"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-ink"
        >
          Santiago Zapata
        </a>
        . Día 1 de 30.{" "}
        <a
          href="https://github.com/Santiago23z/cuaderno-del-fiado"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-ink"
        >
          Código
        </a>
      </p>
    </footer>
  );
}
