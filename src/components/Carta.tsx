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
import CabeceraPedido from "./pedido/CabeceraPedido";
import ConContador, { useEnPedido } from "./pedido/ConContador";
import ListaPedido from "./pedido/ListaPedido";
import { creditosFotos, fotos } from "../fotos";
import dibujo from "../assets/carta/dibujo-shawarma.svg";

// Iconos de línea del menú de categorías, según la referencia.
const iconosCategoria: Record<CategoriaId, string> = {
  shawarmas: "M6 10h12l-1.600 10.500a1.500 1.500 0 0 1-1.500 1.300H9.100a1.500 1.500 0 0 1-1.500-1.300ZM7 10C7 4.500 11 3.500 13.600 4.400M16.900 7.800c.1.700.1 1.400.1 2.200M16.800 4.600a1.600 1.600 0 1 0-3.200 0 1.600 1.600 0 0 0 3.2 0ZM9 13.500h3M9.500 16h5M10 18.500h4",
  especialidades: "M7 14.500c-2.500 0-4-1.700-4-3.700s1.800-3.700 4.300-3.300C8 5.300 9.800 4 12 4s4 1.300 4.700 3.500c2.500-.4 4.300 1.3 4.300 3.3s-1.500 3.700-4 3.700V20H7ZM7 17.500h10",
  bebidas: "M5 6.500h14v3H5ZM6.500 9.500 8 21.500h8l1.500-12M11.500 6.500l1-3.500H14",
  extras: "M5 10.500h14L17.500 21h-11ZM7.500 10.500V6H10M10 10.500V5l1.500-2L13 5v5.500M13 6h3v4.500M16 8h2v2.500",
};

/** Con varios precios por sabor, la tarjeta anuncia el menor. */
function precioDeTarjeta(p: Producto) {
  if (!p.preciosPorSabor) return formatoSoles(p.precio!);
  return `Desde ${formatoSoles(Math.min(p.precio!, ...Object.values(p.preciosPorSabor)))}`;
}

function Tarjeta({ p }: { p: Producto }) {
  const conHoja = p.shawarma || !!p.sabores;
  const elegir = () => (conHoja ? abrirHoja(p.id) : agregarAlPedido(p.id, sinOpciones()));
  const pedible = p.precio !== undefined;
  const enPedido = useEnPedido(p.id);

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
        <h4 className="text-producto text-balance text-tinta">{p.nombre}</h4>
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
          <p className={`font-titular text-rojo tabular-nums ${pedible ? "text-precio" : "text-dato"}`}>
            {pedible ? precioDeTarjeta(p) : p.precioTexto}
          </p>
          {pedible ? (
            // El pseudoelemento hace que toda la tarjeta responda al toque.
            <ConContador n={enPedido}>
              <button
                type="button"
                onClick={elegir}
                aria-label={`Agregar ${p.nombre}${enPedido ? ` (${enPedido} en tu pedido)` : ""}`}
                className="agregar-tarjeta"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                  <path d="M2 3h3l2.5 12h11L21 7H6M9 20h.01M17 20h.01" />
                </svg>
                Agregar
              </button>
            </ConContador>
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
                  className="flex min-h-12 items-center gap-2 rounded-full border-2 border-rojo px-4 font-titular text-lg text-rojo aria-[current]:bg-rojo aria-[current]:text-crema sm:px-5"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-7 shrink-0">
                    <path d={iconosCategoria[c.id]} transform={c.id === "shawarmas" ? "rotate(15 12 12)" : undefined} />
                  </svg>
                  {c.nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {categorias.map((c) => (
          <section key={c.id} id={`cat-${c.id}`} aria-labelledby={`h-${c.id}`} className="categoria">
            <h3 id={`h-${c.id}`} className="text-categoria text-rojo">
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
          <div className="flex pt-1 pb-2">
            <CabeceraPedido titulo="h3" id="titulo-panel" />
          </div>
          <ListaPedido />
        </div>
      </aside>
    </div>
  );
}
