export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line/60 px-4 py-4 text-center text-xs text-ink-muted">
      <p>
        Day 1/30 · hecho por{" "}
        <a
          href="https://x.com/santizapatadev"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-ink"
        >
          Santiago Zapata
        </a>{" "}
        ·{" "}
        <a
          href="https://github.com/Santiago23z"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-ink"
        >
          GitHub
        </a>
      </p>
    </footer>
  );
}
