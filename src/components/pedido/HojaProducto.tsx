import { useState, type FormEvent } from "react";
import {
  carnes,
  cremas,
  extras,
  formatoSoles,
  type Producto,
} from "../../content";
import { MAX_NOTA, precioBase, precioUnitario, sinOpciones } from "../../cart/logica";
import { agregarAlPedido, cerrarHoja } from "../../cart/almacen";
import Cantidad from "./Cantidad";

const grupos = [
  { id: "proteina", titulo: "Proteína adicional" },
  { id: "crema", titulo: "Porción adicional de crema" },
  { id: "papas", titulo: "Papas al hilo extra" },
] as const;

function Opcion(props: {
  tipo: "checkbox" | "radio";
  nombre: string;
  texto: string;
  marcada: boolean;
  bloqueada?: boolean;
  precio?: number;
  /** Precio propio de la opción (no es un adicional). */
  cuesta?: number;
  alCambiar: () => void;
}) {
  return (
    <label className="opcion">
      <input
        type={props.tipo}
        name={props.nombre}
        checked={props.marcada}
        disabled={props.bloqueada}
        onChange={props.alCambiar}
        className="size-5 shrink-0"
      />
      <span className="flex-1">{props.texto}</span>
      {props.precio !== undefined && (
        <span className="tabular-nums">+ {formatoSoles(props.precio)}</span>
      )}
      {props.cuesta !== undefined && (
        <span className="tabular-nums">{formatoSoles(props.cuesta)}</span>
      )}
    </label>
  );
}

export default function HojaProducto({ producto }: { producto: Producto }) {
  const { combo } = producto;
  const [opciones, setOpciones] = useState(() => ({
    ...sinOpciones(),
    armados: Array.from({ length: combo?.shawarmas ?? 0 }, () => ({
      carnes: [] as string[],
      cremas: [] as string[],
    })),
  }));
  const [cantidad, setCantidad] = useState(1);
  const [error, setError] = useState("");

  const alternar = (campo: "carnes" | "cremas" | "extras", id: string) => {
    setError("");
    setOpciones((o) => ({
      ...o,
      [campo]: o[campo].includes(id) ? o[campo].filter((x) => x !== id) : [...o[campo], id],
    }));
  };

  const alternarArmado = (i: number, campo: "carnes" | "cremas", id: string) => {
    setError("");
    setOpciones((o) => ({
      ...o,
      armados: o.armados.map((a, j) =>
        j !== i
          ? a
          : { ...a, [campo]: a[campo].includes(id) ? a[campo].filter((x) => x !== id) : [...a[campo], id] },
      ),
    }));
  };
  // Primer shawarma de la promo al que le faltan carnes.
  const incompleto = opciones.armados.findIndex((a) => a.carnes.length !== combo?.carnes);

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const pide = producto.eligeCarnes;
    let problema = "";
    if (pide && opciones.carnes.length !== pide) {
      problema = `Escoge ${pide} carnes para tu Mixto.`;
    } else if (combo && incompleto >= 0) {
      problema = `Escoge ${combo.carnes} carnes para el shawarma ${incompleto + 1}.`;
    } else if (producto.sabores && !opciones.sabor) {
      problema = "Escoge un sabor.";
    }
    if (problema) {
      setError(problema);
      e.currentTarget.querySelector<HTMLInputElement>("[data-requerido] input:not(:disabled)")?.focus();
      return;
    }
    cerrarHoja();
    agregarAlPedido(producto.id, opciones, cantidad);
  };

  const monto = precioUnitario(producto.id, opciones.extras, opciones.sabor) * cantidad;
  // Si el precio depende del sabor, no se muestra un monto antes de escogerlo.
  const faltaSaberPrecio = !!producto.preciosPorSabor && !opciones.sabor;
  const mensajeError = error && (
    <p role="alert" className="mt-2 font-extrabold text-rojo">
      {error}
    </p>
  );

  return (
    <form onSubmit={enviar} noValidate className="flex max-h-[inherit] flex-col">
      <div className="flex items-start justify-between gap-4 bg-amarillo p-5 text-tinta">
        <div>
          <h2 className="text-3xl leading-tight">{producto.nombre}</h2>
          <p className="mt-1 text-base">{producto.descripcion}</p>
        </div>
        <button type="button" onClick={cerrarHoja} className="cerrar border-tinta focus-visible:outline-tinta!">
          Cerrar
        </button>
      </div>

      <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain p-5">
        {producto.eligeCarnes && (
          <fieldset data-requerido>
            <legend className="subtitulo">Escoge {producto.eligeCarnes} carnes</legend>
            <p className="text-base" aria-live="polite">
              Llevas {opciones.carnes.length} de {producto.eligeCarnes}.
              {opciones.carnes.length >= producto.eligeCarnes && " Para cambiar, desmarca una."}
            </p>
            {carnes.map((c) => {
              const marcada = opciones.carnes.includes(c.id);
              return (
                <Opcion
                  key={c.id}
                  tipo="checkbox"
                  nombre="carnes"
                  texto={c.nombre}
                  marcada={marcada}
                  bloqueada={!marcada && opciones.carnes.length >= producto.eligeCarnes!}
                  alCambiar={() => alternar("carnes", c.id)}
                />
              );
            })}
            {mensajeError}
          </fieldset>
        )}

        {combo &&
          opciones.armados.map((a, i) => (
            <div key={i} className="space-y-3">
              <fieldset data-requerido={i === incompleto || undefined}>
                <legend className="subtitulo">
                  Shawarma {i + 1}: escoge {combo.carnes} carnes
                </legend>
                <p className="text-base" aria-live="polite">
                  Llevas {a.carnes.length} de {combo.carnes}.
                  {a.carnes.length >= combo.carnes && " Para cambiar, desmarca una."}
                </p>
                <div className="grid grid-cols-3 gap-x-3">
                  {carnes.map((c) => {
                    const marcada = a.carnes.includes(c.id);
                    return (
                      <Opcion
                        key={c.id}
                        tipo="checkbox"
                        nombre={`carnes-${i}`}
                        texto={c.nombre}
                        marcada={marcada}
                        bloqueada={!marcada && a.carnes.length >= combo.carnes}
                        alCambiar={() => alternarArmado(i, "carnes", c.id)}
                      />
                    );
                  })}
                </div>
                {i === incompleto && mensajeError}
              </fieldset>
              <fieldset>
                <legend className="font-extrabold">Cremas del shawarma {i + 1}, sin costo</legend>
                <div className="grid grid-cols-2 gap-x-3">
                  {cremas.map((c) => (
                    <Opcion
                      key={c.id}
                      tipo="checkbox"
                      nombre={`cremas-${i}`}
                      texto={c.nombre}
                      marcada={a.cremas.includes(c.id)}
                      alCambiar={() => alternarArmado(i, "cremas", c.id)}
                    />
                  ))}
                </div>
              </fieldset>
            </div>
          ))}

        {producto.sabores && (
          <fieldset data-requerido>
            <legend className="subtitulo">Sabor</legend>
            {producto.sabores.map((s) => (
              <Opcion
                key={s}
                tipo="radio"
                nombre="sabor"
                texto={s}
                cuesta={producto.preciosPorSabor && precioBase(producto.id, s)}
                marcada={opciones.sabor === s}
                alCambiar={() => {
                  setError("");
                  setOpciones((o) => ({ ...o, sabor: s }));
                }}
              />
            ))}
            {mensajeError}
          </fieldset>
        )}

        {producto.shawarma && (
          <>
            <fieldset>
              <legend className="subtitulo">Cremas</legend>
              <p className="text-base">Escoge las que quieras, sin costo. Si no marcas ninguna, va sin cremas.</p>
              <div className="grid grid-cols-2 gap-x-3">
                {cremas.map((c) => (
                  <Opcion
                    key={c.id}
                    tipo="checkbox"
                    nombre="cremas"
                    texto={c.nombre}
                    marcada={opciones.cremas.includes(c.id)}
                    alCambiar={() => alternar("cremas", c.id)}
                  />
                ))}
              </div>
            </fieldset>

            <details className="extras">
              <summary>¿Algo extra? Tiene costo</summary>
              <div className="space-y-4 pt-3">
            {grupos.map((g) => (
              <fieldset key={g.id}>
                <legend className="subtitulo">{g.titulo}</legend>
                {extras
                  .filter((x) => x.grupo === g.id)
                  .map((x) => (
                    <Opcion
                      key={x.id}
                      tipo="checkbox"
                      nombre={g.id}
                      texto={
                        g.id === "papas" ? "Porción extra" : capitalizar(x.nombre.split(": ")[1])
                      }
                      precio={x.precio}
                      marcada={opciones.extras.includes(x.id)}
                      alCambiar={() => alternar("extras", x.id)}
                    />
                  ))}
              </fieldset>
            ))}
              </div>
            </details>
          </>
        )}

        {(producto.shawarma || combo) && (
          <label className="block">
            <span className="subtitulo block">Nota (opcional)</span>
            <textarea
              value={opciones.nota}
              maxLength={MAX_NOTA}
              rows={2}
              placeholder="Por ejemplo: sin cebolla"
              onChange={(e) => setOpciones((o) => ({ ...o, nota: e.target.value }))}
              className="mt-2 w-full rounded-xl border-2 border-tinta bg-blanco p-3 text-base placeholder:text-tinta/70"
            />
          </label>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t-2 border-tinta/15 p-4">
        <Cantidad valor={cantidad} nombre={producto.nombre} alCambiar={setCantidad} />
        <button type="submit" className="boton boton-rojo min-w-40 flex-1 flex-wrap gap-x-2 px-3!">
          {faltaSaberPrecio ? (
            "Agregar"
          ) : (
            <>
              <span>Agregar ·</span> <span className="whitespace-nowrap">{formatoSoles(monto)}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

const capitalizar = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
