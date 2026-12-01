// Estado compartido entre las islas de React y persistencia en el navegador.
import { useSyncExternalStore } from "react";
import { productoPorId, textosPedido } from "../content";
import * as logica from "./logica";
import { datosVacios, type Datos } from "./mensaje";
import { volarAlPedido } from "./vuelo";

const CLAVE = "akari:pedido";

export interface Estado {
  lineas: logica.Linea[];
  /** Producto abierto en la hoja. */
  hoja: string | null;
  carritoAbierto: boolean;
  aviso: string;
  /** Datos del cliente: solo en memoria, no se guardan en el navegador. */
  datos: Datos;
  pidiendoDatos: boolean;
  /** El navegador no deja guardar el carrito. */
  sinGuardado: boolean;
}

const inicial: Estado = {
  lineas: [],
  hoja: null,
  carritoAbierto: false,
  aviso: "",
  datos: datosVacios,
  pidiendoDatos: false,
  sinGuardado: false,
};

let estado = inicial;
let cargado = false;
let espera: ReturnType<typeof setTimeout> | undefined;
const oyentes = new Set<() => void>();

function publicar(cambios: Partial<Estado>) {
  estado = { ...estado, ...cambios };
  oyentes.forEach((f) => f());
}

function cargar() {
  if (cargado || typeof window === "undefined") return;
  cargado = true;
  try {
    estado = { ...estado, lineas: logica.recuperar(localStorage.getItem(CLAVE)) };
  } catch {
    estado = { ...estado, sinGuardado: true };
  }
  // Mantiene el mismo pedido entre pestañas.
  window.addEventListener("storage", (e) => {
    if (e.key === CLAVE) publicar({ lineas: logica.recuperar(e.newValue) });
  });
}

function guardar(lineas: logica.Linea[]) {
  let sinGuardado = false;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(lineas));
  } catch {
    sinGuardado = true;
  }
  publicar({ lineas, sinGuardado });
}

export function avisar(aviso: string) {
  publicar({ aviso });
  clearTimeout(espera);
  espera = setTimeout(() => publicar({ aviso: "" }), 3000);
}

function suscribir(f: () => void) {
  cargar();
  oyentes.add(f);
  return () => {
    oyentes.delete(f);
  };
}

export function useAlmacen(): Estado {
  return useSyncExternalStore(
    suscribir,
    () => {
      cargar();
      return estado;
    },
    () => inicial,
  );
}

export function agregarAlPedido(
  productoId: string,
  opciones: logica.Opciones,
  cantidad = 1,
  /** Botón de donde sale la animación hacia "Mi pedido". */
  origen?: DOMRect,
) {
  cargar();
  const antes = logica.unidades(estado.lineas);
  guardar(logica.agregar(estado.lineas, productoId, opciones, cantidad));
  if (logica.unidades(estado.lineas) - antes < cantidad) {
    avisar(`El máximo es ${logica.MAX_CANTIDAD} por producto con las mismas opciones.`);
    return;
  }
  volarAlPedido(origen);
  const extra = productoId === "shawarma-triple" ? `. ${textosPedido.agregadoTriple}` : "";
  avisar(`Agregado: ${productoPorId(productoId)?.nombre}${extra}`);
}

export const cambiarDatos = (cambios: Partial<Datos>) =>
  publicar({ datos: { ...estado.datos, ...cambios } });
export const pedirDatos = () => publicar({ pidiendoDatos: true });

export const cambiarCantidad = (clave: string, cantidad: number) =>
  guardar(logica.cambiarCantidad(estado.lineas, clave, cantidad));

export const quitarDelPedido = (clave: string) =>
  guardar(logica.quitar(estado.lineas, clave));

export const abrirHoja = (productoId: string) => publicar({ hoja: productoId });
export const cerrarHoja = () => publicar({ hoja: null });

/** En PC lleva al panel fijo; en pantallas chicas abre el pedido completo. */
export function verPedido() {
  const panel = document.getElementById("panel-pedido");
  if (panel && window.matchMedia("(min-width: 1024px)").matches) {
    document.getElementById("zona-carta")?.scrollIntoView({ block: "start" });
    panel.focus({ preventScroll: true });
  } else {
    publicar({ carritoAbierto: true });
  }
}
export const cerrarCarrito = () => publicar({ carritoAbierto: false });
