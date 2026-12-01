import { useId, useState, type FormEvent, type ReactNode } from "react";
import { armarMensaje, enlaceWhatsApp, validar, type Errores } from "../../cart/mensaje";
import { cambiarDatos, useAlmacen } from "../../cart/almacen";

function Campo(props: {
  etiqueta: string;
  error?: string;
  opcional?: boolean;
  children: (attrs: {
    id: string;
    className: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
  }) => ReactNode;
}) {
  const id = useId();
  const idError = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="block text-base font-extrabold">
        {props.etiqueta}
        {props.opcional && <span className="font-semibold"> (opcional)</span>}
      </label>
      {props.children({
        id,
        className: "campo",
        "aria-invalid": !!props.error,
        "aria-describedby": props.error ? idError : undefined,
      })}
      {props.error && (
        <p id={idError} className="error-campo">
          {props.error}
        </p>
      )}
    </div>
  );
}

export default function FormularioPedido() {
  const { datos, lineas } = useAlmacen();
  const [intentado, setIntentado] = useState(false);
  const [abierto, setAbierto] = useState("");
  const grupo = useId();
  const errores: Errores = intentado ? validar(datos) : {};
  const delivery = datos.entrega === "delivery";

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIntentado(true);
    const fallos = Object.keys(validar(datos));
    if (fallos.length) {
      form.querySelector<HTMLElement>(`[data-campo="${fallos[0]}"] :is(input, textarea)`)?.focus();
      return;
    }
    const url = enlaceWhatsApp(armarMensaje(lineas, datos));
    window.open(url, "_blank", "noopener");
    setAbierto(url);
  };

  return (
    <form onSubmit={enviar} noValidate className="mt-4 space-y-4">
      <div data-campo="nombre">
        <Campo etiqueta="Tu nombre" error={errores.nombre}>
          {(a) => (
            <input
              {...a}
              autoComplete="name"
              maxLength={60}
              value={datos.nombre}
              onChange={(e) => cambiarDatos({ nombre: e.target.value })}
            />
          )}
        </Campo>
      </div>

      <fieldset data-campo="entrega" aria-describedby={errores.entrega ? `${grupo}-error` : undefined}>
        <legend className="text-base font-extrabold">¿Cómo lo quieres?</legend>
        <div className="mt-1 grid grid-cols-2 gap-2">
          {(
            [
              ["delivery", "Delivery"],
              ["recojo", "Recojo en tienda"],
            ] as const
          ).map(([valor, texto]) => (
            // "relative" deja la opción oculta junto a su botón: sin él, al recibir
            // el foco el navegador desplaza todo el card y el pedido se pierde de vista.
            <label key={valor} className="relative cursor-pointer">
              <input
                type="radio"
                name={grupo}
                checked={datos.entrega === valor}
                onChange={() => cambiarDatos({ entrega: valor })}
                className="peer sr-only"
              />
              <span className="flex min-h-12 items-center justify-center rounded-xl border-2 border-tinta px-2 text-center text-base leading-tight font-extrabold peer-checked:bg-tinta peer-checked:text-crema peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-tinta">
                {texto}
              </span>
            </label>
          ))}
        </div>
        {errores.entrega && (
          <p id={`${grupo}-error`} className="error-campo">
            {errores.entrega}
          </p>
        )}
      </fieldset>

      {delivery && (
        <>
          <div data-campo="direccion">
            <Campo etiqueta="Dirección" error={errores.direccion}>
              {(a) => (
                <input
                  {...a}
                  autoComplete="street-address"
                  maxLength={160}
                  value={datos.direccion}
                  onChange={(e) => cambiarDatos({ direccion: e.target.value })}
                />
              )}
            </Campo>
          </div>
          <Campo etiqueta="Referencia" opcional>
            {(a) => (
              <input
                {...a}
                maxLength={160}
                value={datos.referencia}
                onChange={(e) => cambiarDatos({ referencia: e.target.value })}
              />
            )}
          </Campo>
        </>
      )}

      <Campo etiqueta="Comentarios" opcional>
        {(a) => (
          <textarea
            {...a}
            rows={2}
            maxLength={240}
            value={datos.comentarios}
            onChange={(e) => cambiarDatos({ comentarios: e.target.value })}
          />
        )}
      </Campo>

      {Object.keys(errores).length > 0 && (
        <p role="alert" className="error-campo">
          Revisa los campos marcados.
        </p>
      )}

      <button type="submit" className="boton boton-wsp w-full">
        Enviar por WhatsApp
      </button>
      <p className="text-base">Se abre WhatsApp con tu pedido escrito. Tienes que pulsar enviar allí.</p>

      <div role="status">
        {abierto && (
          <div className="rounded-xl border-2 border-tinta bg-crema p-3 text-base">
            <p className="font-extrabold">Falta un paso: pulsa enviar en WhatsApp.</p>
            <p>Tu pedido sigue guardado aquí.</p>
            <a
              href={enlaceWhatsApp(armarMensaje(lineas, datos))}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center font-extrabold underline underline-offset-4"
            >
              ¿No se abrió? Abrir WhatsApp
            </a>
          </div>
        )}
      </div>
    </form>
  );
}
