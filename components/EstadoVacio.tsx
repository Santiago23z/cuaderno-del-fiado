interface EstadoVacioProps {
  onAddFirst: () => void;
  onLoadExample: () => void;
}

export default function EstadoVacio({ onAddFirst, onLoadExample }: EstadoVacioProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-line bg-paper-light px-6 py-10 text-center">
      <p className="font-display text-3xl text-ink">Tu cuaderno está vacío</p>
      <p className="text-ink-light">
        Agrega tu primer cliente para empezar a llevar el fiado, o carga un ejemplo para ver cómo funciona.
      </p>
      <div className="mt-2 flex w-full flex-col gap-3">
        <button
          type="button"
          onClick={onAddFirst}
          className="flex min-h-11 items-center justify-center rounded-xl bg-ink px-4 py-3 font-medium text-paper-light transition-opacity hover:opacity-90 motion-reduce:transition-none"
        >
          Agregar mi primer cliente
        </button>
        <button
          type="button"
          onClick={onLoadExample}
          className="flex min-h-11 items-center justify-center rounded-xl border border-line px-4 py-3 font-medium text-ink transition-colors hover:bg-ink/5 motion-reduce:transition-none"
        >
          Cargar ejemplo
        </button>
      </div>
    </div>
  );
}
