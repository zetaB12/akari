import { useEffect } from "react";
import { formatoSoles, productoPorId } from "../../content";
import { total, unidades } from "../../cart/logica";
import { cerrarCarrito, cerrarHoja, useAlmacen, verPedido } from "../../cart/almacen";
import Dialogo from "./Dialogo";
import HojaProducto from "./HojaProducto";
import ListaPedido from "./ListaPedido";

export const contarProductos = (n: number) => `${n} ${n === 1 ? "producto" : "productos"}`;

/** Hoja de producto, pedido a pantalla completa, barra flotante y avisos. */
export default function Pedido() {
  const { lineas, hoja, carritoAbierto, aviso } = useAlmacen();
  const n = unidades(lineas);
  const producto = hoja ? productoPorId(hoja) : undefined;

  // Reserva espacio al final de la página para la barra flotante.
  useEffect(() => {
    document.body.classList.toggle("con-barra", n > 0);
  }, [n]);

  const irALaCarta = () => {
    cerrarCarrito();
    requestAnimationFrame(() => document.getElementById("carta")?.scrollIntoView());
  };

  return (
    <>
      <Dialogo
        abierto={!!producto}
        alCerrar={cerrarHoja}
        titulo={producto?.nombre ?? "Producto"}
        className="hoja"
        cerrarAlFondo={false}
      >
        {producto && <HojaProducto key={producto.id} producto={producto} />}
      </Dialogo>

      <Dialogo
        abierto={carritoAbierto}
        alCerrar={cerrarCarrito}
        titulo="Tu pedido"
        className="pedido-completo"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 bg-amarillo p-4 text-tinta">
            <h2 className="text-3xl">Tu pedido</h2>
            <button type="button" onClick={cerrarCarrito} className="cerrar border-tinta focus-visible:outline-tinta!">
              Cerrar
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
            <ListaPedido alIrALaCarta={irALaCarta} />
            <p role="status" className="mt-3 min-h-18 text-center font-extrabold">
              {carritoAbierto ? aviso : ""}
            </p>
          </div>
        </div>
      </Dialogo>

      {n > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-20 bg-tinta p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
          <button type="button" onClick={verPedido} className="boton boton-principal w-full justify-between! px-5!">
            <span>{contarProductos(n)}</span>
            <span className="tabular-nums">{formatoSoles(total(lineas))}</span>
            <span className="underline underline-offset-4">Pedir</span>
          </button>
        </div>
      )}

      <p role="status" className={`aviso ${n > 0 ? "max-lg:bottom-24!" : ""}`}>
        {!carritoAbierto ? aviso : ""}
      </p>
    </>
  );
}
