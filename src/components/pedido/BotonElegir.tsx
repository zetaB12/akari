import { abrirHoja } from "../../cart/almacen";

export default function BotonElegir({ productoId, texto }: { productoId: string; texto: string }) {
  return (
    <div className="mt-5">
      <button
        type="button"
        onClick={() => abrirHoja(productoId)}
        className="boton bg-rojo font-titular text-xl font-normal! text-crema"
      >
        {texto}
      </button>
    </div>
  );
}
