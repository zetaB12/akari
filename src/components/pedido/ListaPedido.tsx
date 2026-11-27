import { useId, useRef } from "react";
import { formatoSoles, productoPorId, textosPedido } from "../../content";
import { detalle, subtotal, total } from "../../cart/logica";
import {
  avisar,
  cambiarCantidad,
  pedirDatos,
  quitarDelPedido,
  useAlmacen,
} from "../../cart/almacen";
import FormularioPedido from "./FormularioPedido";
import Cantidad from "./Cantidad";

export default function ListaPedido({ alIrALaCarta }: { alIrALaCarta?: () => void }) {
  const { lineas, sinGuardado, pidiendoDatos } = useAlmacen();
  const idAyuda = useId();
  const resumen = useRef<HTMLParagraphElement>(null);
  const vacio = lineas.length === 0;

  return (
    <div data-pedido>
      {vacio ? (
        <div className="py-4">
          <p>{textosPedido.vacio}</p>
          {alIrALaCarta && (
            <button type="button" onClick={alIrALaCarta} className="boton mt-4 bg-rojo text-crema">
              Ver la carta
            </button>
          )}
        </div>
      ) : (
        <ul className="divide-y-2 divide-tinta/15">
          {lineas.map((l) => {
            const nombre = productoPorId(l.productoId)!.nombre;
            // Distingue dos líneas del mismo producto para el lector de pantalla.
            const nombreCompleto = `${nombre} (${detalle(l).join(", ") || "sin opciones"})`;
            return (
              <li key={l.clave} className="py-3">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-extrabold">{nombre}</p>
                  <p className="shrink-0 font-extrabold tabular-nums">
                    {formatoSoles(subtotal(l))}
                  </p>
                </div>
                {detalle(l).map((fila) => (
                  <p key={fila} className="text-base break-words">
                    {fila}
                  </p>
                ))}
                <div className="mt-2 flex items-center justify-between gap-3">
                  <Cantidad
                    valor={l.cantidad}
                    nombre={nombreCompleto}
                    alCambiar={(n) => cambiarCantidad(l.clave, n)}
                  />
                  <button
                    type="button"
                    aria-label={`Quitar ${nombreCompleto}`}
                    onClick={() => {
                      quitarDelPedido(l.clave);
                      avisar(`Quitado: ${nombre}`);
                      // La línea desaparece: el foco pasa al total.
                      resumen.current?.focus();
                    }}
                    className="min-h-11 cursor-pointer px-2 text-base font-extrabold underline underline-offset-4"
                  >
                    Quitar
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className={pidiendoDatos && !vacio ? "" : "pie-pedido"}>
      <p
        ref={resumen}
        tabIndex={-1}
        aria-live="polite"
        aria-atomic="true"
        className="mt-2 flex items-baseline justify-between gap-3 border-t-2 border-tinta pt-3"
      >
        <span className="font-extrabold">Total productos</span>
        <span className="font-titular text-4xl tabular-nums">{formatoSoles(total(lineas))}</span>
      </p>
      <p className="mt-1 text-base">{textosPedido.delivery}</p>
      {sinGuardado && (
        <p className="mt-2 text-base font-extrabold">
          Tu navegador no deja guardar el pedido: se perderá si cierras la página.
        </p>
      )}

      {pidiendoDatos && !vacio ? (
        <FormularioPedido />
      ) : (
        <button
          type="button"
          disabled={vacio}
          aria-describedby={vacio ? idAyuda : undefined}
          onClick={(e) => {
            const caja = e.currentTarget.closest("[data-pedido]")!;
            pedirDatos();
            requestAnimationFrame(() => caja.querySelector<HTMLInputElement>("form input")?.focus());
          }}
          className="boton mt-4 w-full bg-rojo font-titular text-xl font-normal! text-crema disabled:cursor-not-allowed disabled:bg-transparent disabled:border-tinta/40 disabled:text-tinta/70 disabled:transform-none"
        >
          Continuar con mis datos
        </button>
      )}
      {vacio && (
        <p id={idAyuda} className="mt-2 text-center text-base">
          Agrega un producto para continuar.
        </p>
      )}
      </div>
    </div>
  );
}
