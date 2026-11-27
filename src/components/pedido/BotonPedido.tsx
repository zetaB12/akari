import { unidades } from "../../cart/logica";
import { useAlmacen, verPedido } from "../../cart/almacen";

export default function BotonPedido() {
  const { lineas } = useAlmacen();
  return (
    <button type="button" onClick={verPedido} className="boton bg-tinta text-crema min-h-11! px-5! text-base">
      Mi pedido · {unidades(lineas)}
    </button>
  );
}
