interface EstadoVacioProps {
  onAddFirst: () => void;
  onLoadExample: () => void;
}

export default function EstadoVacio({ onAddFirst, onLoadExample }: EstadoVacioProps) {
  return (
    <div className="flex flex-col items-center gap-4 border border-dashed border-line px-6 py-10 text-center">
      <p className="text-xl font-bold text-ink">Tu cuaderno está en blanco</p>
      <p className="text-ink-light">Anota a quién le fías y cuánto. Nosotros sumamos.</p>
      <div className="mt-2 flex w-full flex-col gap-3">
        <button
          type="button"
          onClick={onAddFirst}
          className="flex min-h-11 items-center justify-center rounded-md bg-ink px-4 py-3 font-medium text-paper-light transition-opacity hover:opacity-90 motion-reduce:transition-none"
        >
          Anotar primer cliente
        </button>
        <button
          type="button"
          onClick={onLoadExample}
          className="flex min-h-11 items-center justify-center rounded-md border border-line px-4 py-3 font-medium text-ink transition-colors hover:bg-ink/5 motion-reduce:transition-none"
        >
          Ver un ejemplo
        </button>
      </div>
    </div>
  );
}
