import { unidades } from "../../cart/logica";
import { useAlmacen, verPedido } from "../../cart/almacen";

export default function BotonPedido() {
  const { lineas } = useAlmacen();
  const n = unidades(lineas);
  return (
    <button type="button" data-destino-pedido onClick={verPedido} className="boton boton-amarillo boton-chico min-h-11! gap-2 px-4! text-lg!">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
        <path d="M2 3h3l2.5 12h11L21 7H6M9 20h.01M17 20h.01" />
      </svg>
      Mi pedido
      {/* La clave reinicia el brinco cada vez que cambia la cantidad. */}
      <span key={n} className="insignia">
        {n}
        <span className="sr-only"> {n === 1 ? "producto" : "productos"}</span>
      </span>
    </button>
  );
}
