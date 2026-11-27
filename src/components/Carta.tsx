import { useEffect, useState } from "react";
import {
  categorias,
  extras,
  formatoSoles,
  productos,
  type CategoriaId,
  type Producto,
} from "../content";
import { sinOpciones } from "../cart/logica";
import { enlaceWhatsApp } from "../cart/mensaje";
import { abrirHoja, agregarAlPedido, useAlmacen } from "../cart/almacen";
import ListaPedido from "./pedido/ListaPedido";

function Tarjeta({ p }: { p: Producto }) {
  const conHoja = p.shawarma || !!p.sabores;
  const elegir = () => (conHoja ? abrirHoja(p.id) : agregarAlPedido(p.id, sinOpciones()));
  const pedible = p.precio !== undefined;

  return (
    <li className="tarjeta">
      {/* Tope en arco apuntado. */}
      <svg viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden="true" className="block h-12 w-full">
        <path d="M0 48C0 20 150 30 200 0C250 30 400 20 400 48Z" fill="var(--color-crema)" />
      </svg>
      <div className="flex flex-1 flex-col rounded-b-2xl bg-crema px-5 pt-1 pb-5">
        <h4 className="text-producto leading-tight text-balance">{p.nombre}</h4>
        {p.etiqueta && (
          <p className="mt-2 self-start rounded-full bg-rojo px-3 py-0.5 text-base font-extrabold text-crema">
            {p.etiqueta}
          </p>
        )}
        <p className="mt-2 text-base">{p.descripcion}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <p className={`font-titular text-rojo tabular-nums ${pedible ? "text-2xl" : "text-xl"}`}>
            {pedible ? formatoSoles(p.precio!) : p.precioTexto}
          </p>
          {pedible ? (
            // El pseudoelemento hace que toda la tarjeta responda al toque.
            <button
              type="button"
              onClick={elegir}
              aria-label={`${conHoja ? "Elegir" : "Agregar"} ${p.nombre}`}
              className="agregar-tarjeta"
            >
              <svg viewBox="0 0 16 16" className="size-5" aria-hidden="true">
                <path d="M2 8h12M8 2v12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </button>
          ) : (
            <a
              href={enlaceWhatsApp(`Hola Akari, ¿qué presentaciones y sabores de ${p.nombre} tienen?`)}
              target="_blank"
              rel="noopener"
              aria-label={`Consultar ${p.nombre} por WhatsApp`}
              className="flex min-h-11 items-center text-base font-extrabold underline underline-offset-4"
            >
              Consultar
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

const lineasExtras = [
  { nombre: "Proteína adicional", detalle: "Pollo, res o cerdo.", grupo: "proteina" },
  { nombre: "Porción extra de crema", detalle: "Ajo, tocino, huancaína o rocoto.", grupo: "crema" },
  { nombre: "Papas al hilo", detalle: "Porción extra.", grupo: "papas" },
];

function useCategoriaVisible() {
  const [visible, setVisible] = useState<CategoriaId>("shawarmas");
  useEffect(() => {
    const alDesplazar = () => {
      const limite = window.innerHeight * 0.4;
      let actual: CategoriaId = categorias[0].id;
      for (const c of categorias) {
        const el = document.getElementById(`cat-${c.id}`);
        if (el && el.getBoundingClientRect().top <= limite) actual = c.id;
      }
      setVisible(actual);
    };
    alDesplazar();
    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => window.removeEventListener("scroll", alDesplazar);
  }, []);
  // En celular la barra se desplaza para mostrar la categoría actual.
  useEffect(() => {
    const enlace = document.querySelector<HTMLElement>(`.categorias a[href="#cat-${visible}"]`);
    const lista = enlace?.closest("ul");
    if (!enlace || !lista) return;
    const a = enlace.getBoundingClientRect();
    const l = lista.getBoundingClientRect();
    if (a.left < l.left || a.right > l.right) {
      lista.scrollLeft += a.left - l.left - (l.width - a.width) / 2;
    }
  }, [visible]);
  return visible;
}

export default function Carta() {
  const visible = useCategoriaVisible();
  const { hoja } = useAlmacen();

  return (
    <div
      id="zona-carta"
      className="contenedor lg:grid lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start lg:gap-8 xl:grid-cols-[minmax(0,1fr)_24rem]"
      data-hoja={hoja ?? undefined}
    >
      <div className="min-w-0">
        <nav aria-label="Categorías de la carta" className="categorias">
          <ul className="flex gap-2 overflow-x-auto p-1">
            {categorias.map((c) => (
              <li key={c.id} className="shrink-0">
                <a
                  href={`#cat-${c.id}`}
                  aria-current={visible === c.id ? "true" : undefined}
                  className="flex min-h-11 items-center rounded-t-3xl rounded-b-lg border-2 border-rojo px-4 text-base font-extrabold text-rojo aria-[current]:bg-rojo aria-[current]:text-crema"
                >
                  {c.nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {categorias.map((c) => (
          <section key={c.id} id={`cat-${c.id}`} aria-labelledby={`h-${c.id}`} className="categoria">
            <h3 id={`h-${c.id}`} className="text-3xl text-rojo">
              {c.nombre}
            </h3>
            {c.id === "extras" ? (
              <>
                <p className="mt-1">Se agregan al elegir tu shawarma.</p>
                <ul className="mt-3 divide-y-2 divide-tinta/15 rounded-2xl bg-crema px-5">
                  {lineasExtras.map((x) => (
                    <li key={x.grupo} className="flex items-baseline justify-between gap-4 py-3">
                      <div>
                        <p className="font-extrabold">{x.nombre}</p>
                        <p className="text-base">{x.detalle}</p>
                      </div>
                      <p className="shrink-0 font-titular text-2xl text-rojo tabular-nums">
                        {formatoSoles(extras.find((e) => e.grupo === x.grupo)!.precio)}
                      </p>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <ul className="rejilla">
                {productos
                  .filter((p) => p.categoria === c.id)
                  .map((p) => (
                    <Tarjeta key={p.id} p={p} />
                  ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <aside
        id="panel-pedido"
        tabIndex={-1}
        aria-labelledby="titulo-panel"
        className="panel-pedido sobre-claro max-lg:hidden"
      >
        <div className="panel-cuerpo">
          <h3 id="titulo-panel" className="text-center text-3xl">
            Tu pedido
          </h3>
          <ListaPedido />
        </div>
      </aside>
    </div>
  );
}
