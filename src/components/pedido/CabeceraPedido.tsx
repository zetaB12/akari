import { unidades } from "../../cart/logica";
import { useAlmacen } from "../../cart/almacen";

export const contarProductos = (n: number) =>
  `${n} ${n === 1 ? "producto" : "productos"}`;

/** Las tres rayitas del logo, a la derecha de un texto. */
export function Rayitas({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 40 48"
      aria-hidden="true"
      className={`rayitas ${className}`}
    >
      <path d="M30 6l-7 13M36 26l-15 5M9 4l3 14" />
    </svg>
  );
}

/** Icono, título y contador: la cabecera del panel y del pedido completo. */
export default function CabeceraPedido({
  titulo: Titulo,
  id,
}: {
  titulo: "h2" | "h3";
  id?: string;
}) {
  const n = unidades(useAlmacen().lineas);

  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-9 shrink-0"
      >
        <path d="M2 3h3l2.500 12h11L21 7H6M9 20h.010M17 20h.010" />
      </svg>
      <span className="relative mr-3 shrink-0">
        <Titulo id={id} className="text-[1.75rem] leading-tight">
          Tu pedido
        </Titulo>
        <Rayitas className="absolute -top-1.5 -right-4 w-4" />
      </span>
      {n > 0 && (
        <p className="ml-auto whitespace-nowrap rounded-full bg-crema px-2.5 py-1 text-center text-sm leading-tight font-extrabold">
          {contarProductos(n)}
        </p>
      )}
    </div>
  );
}
