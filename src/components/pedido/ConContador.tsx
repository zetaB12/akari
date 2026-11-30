import type { ReactNode } from "react";
import { useAlmacen } from "../../cart/almacen";
import { unidades } from "../../cart/logica";

/** Cuántas unidades de un producto hay en el pedido, sumando todas sus variantes. */
export const useEnPedido = (productoId: string) =>
  unidades(useAlmacen().lineas.filter((l) => l.productoId === productoId));

/**
 * Envuelve un botón y le pone encima el círculo con esa cantidad.
 * El envoltorio no lleva "position": así el botón de la tarjeta puede seguir
 * extendiendo su zona táctil a toda la tarjeta.
 */
export default function ConContador({ n, children }: { n: number; children: ReactNode }) {
  return (
    <span className="con-contador">
      {children}
      {/* Para el lector de pantalla, la cantidad va en el nombre del botón. */}
      {n > 0 && (
        <span key={n} aria-hidden="true" className="contador">
          {n}
        </span>
      )}
    </span>
  );
}
