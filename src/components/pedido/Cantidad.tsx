import { MAX_CANTIDAD } from "../../cart/logica";

interface Props {
  valor: number;
  nombre: string;
  alCambiar: (n: number) => void;
}

export default function Cantidad({ valor, nombre, alCambiar }: Props) {
  const clase =
    "flex size-11 items-center justify-center rounded-full border-2 border-tinta cursor-pointer disabled:cursor-not-allowed disabled:opacity-35";
  return (
    <div role="group" aria-label={`Cantidad de ${nombre}`} className="flex items-center gap-1">
      <button
        type="button"
        className={clase}
        aria-label={`Restar uno de ${nombre}`}
        disabled={valor <= 1}
        onClick={() => alCambiar(valor - 1)}
      >
        <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
          <path d="M2 8h12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </button>
      <span className="min-w-8 text-center font-extrabold tabular-nums" aria-live="polite">
        {valor}
      </span>
      <button
        type="button"
        className={clase}
        aria-label={`Sumar uno de ${nombre}`}
        disabled={valor >= MAX_CANTIDAD}
        onClick={() => alCambiar(valor + 1)}
      >
        <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
          <path d="M2 8h12M8 2v12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
