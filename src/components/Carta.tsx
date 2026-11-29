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
import { creditosFotos, fotos } from "../fotos";
import dibujo from "../assets/carta/dibujo-shawarma.svg";

/** Con varios precios por sabor, la tarjeta anuncia el menor. */
function precioDeTarjeta(p: Producto) {
  if (!p.preciosPorSabor) return formatoSoles(p.precio!);
  return `Desde ${formatoSoles(Math.min(p.precio!, ...Object.values(p.preciosPorSabor)))}`;
}

function Tarjeta({ p }: { p: Producto }) {
  const conHoja = p.shawarma || !!p.sabores;
  const elegir = () => (conHoja ? abrirHoja(p.id) : agregarAlPedido(p.id, sinOpciones()));
  const pedible = p.precio !== undefined;

  return (
    <li className="tarjeta">
      {(fotos[p.id] || p.shawarma) && (
        <div className="foto-tarjeta">
          {fotos[p.id] ? (
            // El nombre del producto ya describe la foto.
            <img src={fotos[p.id].src} alt="" width="272" height="124" loading="lazy" />
          ) : (
            <img src={dibujo.src} alt="" width="200" height="240" loading="lazy" className="dibujo" />
          )}
        </div>
      )}
      <div className="flex flex-1 flex-col px-4 pt-3 pb-4">
        <h4 className="text-producto leading-tight text-balance text-rojo">{p.nombre}</h4>
        {p.etiqueta && (
          <p className="sello">
            {p.etiqueta === "El más pedido" && (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true" className="size-5">
                <path d="M3 8l5 4 4-7 4 7 5-4-2 11H5z" />
              </svg>
            )}
            {p.etiqueta}
          </p>
        )}
        <p className="mt-2 text-base">{p.descripcion}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <p className={`font-titular text-rojo tabular-nums ${pedible ? "text-2xl" : "text-xl"}`}>
            {pedible ? precioDeTarjeta(p) : p.precioTexto}
          </p>
          {pedible ? (
            // El pseudoelemento hace que toda la tarjeta responda al toque.
            <button
              type="button"
              onClick={elegir}
              aria-label={`Agregar ${p.nombre}`}
              className="agregar-tarjeta"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                <path d="M2 3h3l2.5 12h11L21 7H6M9 20h.01M17 20h.01" />
              </svg>
              Agregar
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

function CreditosFotos() {
  const enlace = "underline underline-offset-2";
  return (
    <details className="mt-6 text-sm">
      <summary className="flex min-h-11 cursor-pointer items-center font-extrabold">Créditos de las fotos</summary>
      <p>Recortadas y ajustadas. Cada una conserva la licencia indicada.</p>
      <ul className="mt-2 space-y-1">
        {creditosFotos.map((f) => (
          <li key={f.pagina} className="break-words">
            {productos.find((p) => p.id === f.productoId)?.nombre}:{" "}
            <a href={f.pagina} target="_blank" rel="noopener" className={enlace}>
              {f.titulo}
            </a>
            , de {f.autor},{" "}
            <a href={f.enlaceLicencia} target="_blank" rel="noopener" className={enlace}>
              {f.licencia}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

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
                  className="flex min-h-11 items-center rounded-full border-2 border-rojo px-4 text-base font-extrabold text-rojo aria-[current]:bg-rojo aria-[current]:text-crema"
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
                <ul className="mt-3 divide-y-2 divide-tinta/15 rounded-2xl bg-blanco px-5">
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
        <CreditosFotos />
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
