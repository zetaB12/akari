import { useState } from "react";
import {
  carneInicial,
  formatoSoles,
  productoPorId,
  selectorCarnes,
  type CarneId,
} from "../content";
import { abrirHoja } from "../cart/almacen";

interface Props {
  trompoSrc: string;
}

export default function SelectorCarne({ trompoSrc }: Props) {
  const [elegida, setElegida] = useState<CarneId>(carneInicial);
  const producto = productoPorId(`shawarma-${elegida}`)!;

  return (
    <div id="selector" className="w-full max-w-md scroll-mt-4">
      <fieldset>
        <legend className="mb-3 font-titular text-producto max-md:sr-only">
          Elige tu carne
        </legend>
        <div className="grid grid-cols-4 gap-2 md:grid-cols-2">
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
              <span className="flex min-h-12 items-center justify-center rounded-t-3xl rounded-b-lg border-2 border-tinta/60 text-base font-extrabold hover:bg-crema peer-checked:border-rojo peer-checked:bg-rojo peer-checked:text-crema peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-tinta">
                {c.corto}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="sobre-claro mt-3 flex items-stretch gap-3 rounded-3xl bg-crema p-4 text-tinta">
        {/* El trompo junto a la brasa. */}
        <div className="brasa flex shrink-0 items-end justify-center self-stretch rounded-t-full rounded-b-lg px-2 pt-3 pb-1">
          <img
            src={trompoSrc}
            alt=""
            width={72}
            height={212}
            className="h-auto w-18"
          />
        </div>
        <div className="min-w-0 flex-1 self-center">
          <p aria-live="polite" aria-atomic="true">
            <span className="block text-base font-extrabold">
              {producto.nombre}
            </span>
            <span className="block font-titular text-4xl leading-tight text-rojo tabular-nums">
              {formatoSoles(producto.precio!)}
            </span>
          </p>
          <button
            type="button"
            onClick={() => abrirHoja(producto.id)}
            className="boton boton-principal mt-2 w-full"
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
}
