import { abrirHoja } from "../../cart/almacen";
import ConContador, { useEnPedido } from "./ConContador";

/** Abre la hoja de la promo para armarla y sumarla al pedido. */
export default function BotonPromo({ id }: { id: string }) {
  const enPedido = useEnPedido(id);

  return (
    <ConContador n={enPedido}>
      <button
        type="button"
        onClick={() => abrirHoja(id)}
        aria-label={`Agregar al pedido${enPedido ? ` (${enPedido} en tu pedido)` : ""}`}
        className="boton boton-rojo gap-2"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-6">
          <path d="M2 3h3l2.5 12h11L21 7H6M9 20h.01M17 20h.01" />
        </svg>
        Agregar al pedido
      </button>
    </ConContador>
  );
}
