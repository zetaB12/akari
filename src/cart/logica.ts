// Lógica pura del carrito: sin React ni navegador, para poder probarla.
// Solo se guardan las elecciones; los precios salen siempre de content.ts.
import { carnes, cremas, extras, productoPorId } from "../content.ts";

/** Elecciones de cada shawarma dentro de una promo. */
export interface Armado {
  carnes: string[];
  cremas: string[];
}

export interface Opciones {
  armados: Armado[];
  carnes: string[];
  cremas: string[];
  extras: string[];
  sabor: string;
  nota: string;
}

export interface Linea extends Opciones {
  clave: string;
  productoId: string;
  cantidad: number;
}

export const MAX_CANTIDAD = 20;
export const MAX_NOTA = 140;

export const sinOpciones = (): Opciones => ({
  armados: [],
  carnes: [],
  cremas: [],
  extras: [],
  sabor: "",
  nota: "",
});

/** Deja las opciones en el orden de la carta para poder compararlas. */
function normalizar(o: Opciones): Opciones {
  const ordenar = (elegidas: string[], validas: readonly { id: string }[]) =>
    validas.filter((v) => elegidas.includes(v.id)).map((v) => v.id);
  return {
    armados: o.armados.map((a) => ({
      carnes: ordenar(a.carnes, carnes),
      cremas: ordenar(a.cremas, cremas),
    })),
    carnes: ordenar(o.carnes, carnes),
    cremas: ordenar(o.cremas, cremas),
    extras: ordenar(o.extras, extras),
    sabor: o.sabor,
    nota: o.nota.trim().slice(0, MAX_NOTA),
  };
}

export function claveDe(productoId: string, opciones: Opciones): string {
  const o = normalizar(opciones);
  const armados = o.armados.map((a) => [a.carnes, a.cremas]);
  return JSON.stringify([productoId, o.carnes, o.cremas, o.extras, o.sabor, o.nota, armados]);
}

const limitar = (n: number) => Math.min(MAX_CANTIDAD, Math.max(1, Math.trunc(n)));

/** Mismo producto con las mismas opciones suma cantidad; si no, es otra línea. */
export function agregar(
  lineas: Linea[],
  productoId: string,
  opciones: Opciones,
  cantidad = 1,
): Linea[] {
  const o = normalizar(opciones);
  const clave = claveDe(productoId, o);
  if (lineas.some((l) => l.clave === clave)) {
    return lineas.map((l) =>
      l.clave === clave ? { ...l, cantidad: limitar(l.cantidad + cantidad) } : l,
    );
  }
  return [...lineas, { ...o, clave, productoId, cantidad: limitar(cantidad) }];
}

export const cambiarCantidad = (lineas: Linea[], clave: string, cantidad: number) =>
  lineas.map((l) => (l.clave === clave ? { ...l, cantidad: limitar(cantidad) } : l));

export const quitar = (lineas: Linea[], clave: string) =>
  lineas.filter((l) => l.clave !== clave);

// Se suma en céntimos para no arrastrar errores de decimales.
const centimos = (soles: number) => Math.round(soles * 100);

/** Precio sin extras: algunos sabores tienen el suyo. */
export function precioBase(productoId: string, sabor = ""): number {
  const p = productoPorId(productoId);
  return p?.preciosPorSabor?.[sabor] ?? p?.precio ?? 0;
}

export function precioUnitario(productoId: string, extrasIds: string[], sabor = ""): number {
  const base = centimos(precioBase(productoId, sabor));
  const adicionales = extras
    .filter((e) => extrasIds.includes(e.id))
    .reduce((suma, e) => suma + centimos(e.precio), 0);
  return (base + adicionales) / 100;
}

export const subtotal = (l: Linea) =>
  (centimos(precioUnitario(l.productoId, l.extras, l.sabor)) * l.cantidad) / 100;

export const total = (lineas: Linea[]) =>
  lineas.reduce((suma, l) => suma + centimos(subtotal(l)), 0) / 100;

export const unidades = (lineas: Linea[]) =>
  lineas.reduce((suma, l) => suma + l.cantidad, 0);

/** Valida lo recuperado del navegador y descarta lo que ya no existe. */
export function recuperar(texto: string | null): Linea[] {
  if (!texto) return [];
  let datos: unknown;
  try {
    datos = JSON.parse(texto);
  } catch {
    return [];
  }
  if (!Array.isArray(datos)) return [];

  const esLista = (v: unknown): v is string[] =>
    Array.isArray(v) && v.every((x) => typeof x === "string");

  let lineas: Linea[] = [];
  for (const d of datos) {
    if (!d || typeof d !== "object") continue;
    const producto = productoPorId(d.productoId);
    if (!producto || producto.precio === undefined) continue;
    if (!esLista(d.carnes) || !esLista(d.cremas) || !esLista(d.extras)) continue;
    if (typeof d.sabor !== "string" || typeof d.nota !== "string") continue;
    if (!Number.isFinite(d.cantidad) || d.cantidad < 1) continue;
    // Solo las promos guardan armados; los pedidos anteriores no traen el campo.
    const armados: unknown = producto.combo ? d.armados : [];
    if (!Array.isArray(armados)) continue;
    if (!armados.every((a) => a && esLista(a.carnes) && esLista(a.cremas))) continue;
    const o = normalizar({ ...d, armados });
    const { combo } = producto;
    if (
      combo &&
      (o.armados.length !== combo.shawarmas ||
        o.armados.some((a) => a.carnes.length !== combo.carnes))
    )
      continue;
    if (producto.eligeCarnes && o.carnes.length !== producto.eligeCarnes) continue;
    if (producto.sabores && !producto.sabores.includes(o.sabor)) continue;
    lineas = agregar(lineas, producto.id, o, d.cantidad);
  }
  return lineas;
}

/** Opciones elegidas de una línea, en texto, para el carrito. */
export function detalle(l: Linea): string[] {
  const nombres = (ids: string[], lista: readonly { id: string; nombre: string }[]) =>
    lista.filter((x) => ids.includes(x.id)).map((x) => x.nombre);
  const filas: string[] = [];
  l.armados.forEach((a, i) => {
    const eleccion = nombres(a.cremas, cremas).join(", ");
    filas.push(
      `Shawarma ${i + 1}: ${nombres(a.carnes, carnes).join(" y ")}. ${eleccion ? `Cremas: ${eleccion}` : "Sin cremas"}`,
    );
  });
  const incluye = productoPorId(l.productoId)?.combo?.incluye;
  if (incluye) filas.push(`Incluye: ${incluye}`);
  if (l.sabor) filas.push(l.sabor);
  if (l.carnes.length) filas.push(`Carnes: ${nombres(l.carnes, carnes).join(", ")}`);
  if (productoPorId(l.productoId)?.shawarma) {
    filas.push(
      l.cremas.length ? `Cremas: ${nombres(l.cremas, cremas).join(", ")}` : "Sin cremas",
    );
  }
  for (const e of extras.filter((x) => l.extras.includes(x.id)))
    filas.push(`Extra: ${e.nombre} (+S/ ${e.precio.toFixed(2)} c/u)`);
  if (l.nota) filas.push(`Nota: ${l.nota}`);
  return filas;
}
