import { useState } from "react";
import {
  carneInicial,
  formatoSoles,
  productoPorId,
  selectorCarnes,
  type CarneId,
} from "../content";
import { abrirHoja } from "../cart/almacen";

export default function SelectorCarne() {
  const [elegida, setElegida] = useState<CarneId>(carneInicial);
  const producto = productoPorId(`shawarma-${elegida}`)!;

  return (
    <div id="selector" className="flex w-full scroll-mt-4 flex-col gap-2 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
      <fieldset className="lg:flex lg:items-center lg:gap-5">
        <legend className="float-left mr-5 font-titular text-producto max-xl:sr-only">
          Elige tu carne
        </legend>
        <div className="grid grid-cols-4 gap-2 lg:w-[28rem]">
          {selectorCarnes.map((c) => (
            <label key={c.id} className="cursor-pointer">
              <input
                type="radio"
                name="carne"
                value={c.id}
                checked={c.id === elegida}
                onChange={() => setElegida(c.id)}
                className="peer sr-only"
              />
              <span className="flex min-h-12 items-center justify-center rounded-t-3xl rounded-b-lg border-2 border-tinta/60 text-base font-extrabold hover:bg-amarillo/40 peer-checked:border-rojo peer-checked:bg-rojo peer-checked:text-crema peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-tinta">
                {c.corto}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex items-center justify-between gap-4 lg:gap-8">
        <p aria-live="polite" aria-atomic="true" className="min-w-0">
          <span className="block text-base leading-tight font-extrabold">
            {producto.nombre}
          </span>
          <span className="block font-titular text-4xl leading-tight text-rojo tabular-nums">
            {formatoSoles(producto.precio!)}
          </span>
        </p>
        <button
          type="button"
          onClick={() => abrirHoja(producto.id)}
          className="boton boton-principal min-w-40 shrink-0 lg:min-w-52"
        >
          Agregar
        </button>
      </div>
    </div>
  );
}
