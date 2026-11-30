import { MAX_CANTIDAD } from "../../cart/logica";

interface Props {
  valor: number;
  nombre: string;
  alCambiar: (n: number) => void;
}

export default function Cantidad({ valor, nombre, alCambiar }: Props) {
  return (
    <div role="group" aria-label={`Cantidad de ${nombre}`} className="cantidad">
      <button
        type="button"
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
