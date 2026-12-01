import { useId, useRef } from "react";
import { formatoSoles, productoPorId, textosPedido } from "../../content";
import { detalle, precioUnitario, subtotal, total } from "../../cart/logica";
import {
  avisar,
  cambiarCantidad,
  pedirDatos,
  quitarDelPedido,
  useAlmacen,
} from "../../cart/almacen";
import FormularioPedido from "./FormularioPedido";
import Cantidad from "./Cantidad";

export default function ListaPedido({
  alIrALaCarta,
}: {
  alIrALaCarta?: () => void;
}) {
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
            <button
              type="button"
              onClick={alIrALaCarta}
              className="boton boton-rojo mt-4"
            >
              Ver la carta
            </button>
          )}
        </div>
      ) : (
        <ul className="divide-y-2 divide-tinta/15">
          {lineas.map((l) => {
            const { nombre, combo } = productoPorId(l.productoId)!;
            const filas = detalle(l);
            // Distingue dos líneas del mismo producto para el lector de pantalla.
            const nombreCompleto = `${nombre} (${filas.join(", ") || "sin opciones"})`;
            return (
              <li key={l.clave} className="linea-pedido">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                      <p className="font-titular text-xl leading-tight">
                        {nombre}
                      </p>
                      {combo && (
                        <p className="flex items-center gap-1 rounded-full bg-amarillo px-2 py-0.5 text-sm font-extrabold ring-1 ring-tinta/25">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-4"
                          >
                            <path d="M3 8l5 4 4-7 4 7 5-4-2 11H5z" />
                          </svg>
                          Combo
                        </p>
                      )}
                    </div>
                    <p className="shrink-0 font-titular text-xl leading-tight text-rojo tabular-nums">
                      {formatoSoles(subtotal(l))}
                    </p>
                  </div>
                  {/* Precio unitario, con los extras incluidos. */}
                  <p className="mt-1 text-sm leading-snug tabular-nums">
                    {formatoSoles(precioUnitario(l.productoId, l.extras, l.sabor))} c/u
                  </p>
                  {!combo &&
                    filas.map((fila) => (
                      <p
                        key={fila}
                        className="mt-1 text-sm leading-snug break-words"
                      >
                        {fila}
                      </p>
                    ))}
                </div>
                {combo && (
                  <div className="linea-incluye">
                    <p className="font-extrabold text-rojo">Incluye:</p>
                    <ul className="list-disc pl-4">
                      {filas.map((fila) => (
                        <li key={fila} className="break-words">
                          {fila.replace(/^Incluye: /, "")}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="linea-acciones">
                  <Cantidad
                    valor={l.cantidad}
                    nombre={nombreCompleto}
                    alCambiar={(n) => cambiarCantidad(l.clave, n)}
                  />
                  <button
                    type="button"
                    aria-label={`Eliminar ${nombreCompleto}`}
                    onClick={() => {
                      quitarDelPedido(l.clave);
                      avisar(`Eliminado: ${nombre}`);
                      // La línea desaparece: el foco pasa al total.
                      resumen.current?.focus();
                    }}
                    className="ml-auto flex min-h-11 cursor-pointer items-center gap-1 text-sm font-extrabold text-rojo"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="size-4"
                    >
                      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
                    </svg>
                    <span className="underline underline-offset-4">
                      Eliminar
                    </span>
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
          className="total-pedido"
        >
          <span className="total-texto">Total del pedido</span>
          <span className="total-monto">{formatoSoles(total(lineas))}</span>
        </p>
        <p className="mt-3 flex items-start justify-center gap-2 text-sm leading-snug">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            className="size-5 shrink-0"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v5M12 8h.01" />
          </svg>
          {textosPedido.delivery}
        </p>
        {sinGuardado && (
          <p className="mt-2 text-base font-extrabold">
            Tu navegador no deja guardar el pedido: se perderá si cierras la
            página.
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
              requestAnimationFrame(() =>
                caja.querySelector<HTMLInputElement>("form input")?.focus(),
              );
            }}
            className="boton boton-rojo boton-continuar mt-4 w-full"
          >
            Continuar con mis datos
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-6 shrink-0"
            >
              <path d="M4 12h15M13 6l6 6-6 6" />
            </svg>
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
