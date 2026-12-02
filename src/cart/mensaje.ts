// Datos del pedido, validación y mensaje de WhatsApp. Lógica pura.
import { extras, cremas, carnes, negocio, productoPorId, versionPrueba } from "../content.ts";
import { precioBase, total, type Linea } from "./logica.ts";

export type Entrega = "delivery" | "recojo";

export interface Datos {
  nombre: string;
  entrega: Entrega | "";
  direccion: string;
  referencia: string;
  comentarios: string;
}

export const datosVacios: Datos = {
  nombre: "",
  entrega: "",
  direccion: "",
  referencia: "",
  comentarios: "",
};

export type Errores = Partial<Record<"nombre" | "entrega" | "direccion", string>>;

export function validar(d: Datos): Errores {
  const errores: Errores = {};
  if (!d.nombre.trim()) errores.nombre = "Escribe tu nombre para saber de quién es el pedido.";
  if (!d.entrega) errores.entrega = "Escoge delivery o recojo en tienda.";
  if (d.entrega === "delivery" && !d.direccion.trim())
    errores.direccion = "Escribe la dirección a la que llevamos tu pedido.";
  return errores;
}

// Un salto de línea en un campo no debe alterar la forma del mensaje.
const unaLinea = (t: string) => t.replace(/\s+/g, " ").trim();

const soles = (centimos: number) => `S/ ${(centimos / 100).toFixed(2)}`;

function lineaDelMensaje(l: Linea): string[] {
  const p = productoPorId(l.productoId)!;
  const nombre = p.nombreConSabor && l.sabor
    ? p.nombreConSabor.replace("{sabor}", l.sabor)
    : p.nombre;
  const nombres = (ids: string[], lista: readonly { id: string; nombre: string }[]) =>
    lista.filter((x) => ids.includes(x.id)).map((x) => x.nombre).join(", ");

  const filas = [
    `${l.cantidad} x ${nombre}: ${soles(Math.round(precioBase(p.id, l.sabor) * 100) * l.cantidad)}`,
  ];
  l.armados.forEach((a, i) =>
    filas.push(
      `   Shawarma ${i + 1} (cremas: ${a.cremas.length ? nombres(a.cremas, cremas) : "ninguna"})`,
    ),
  );
  if (p.combo) filas.push(`   Incluye: ${p.combo.incluye}`);
  if (l.carnes.length) filas.push(`   Carnes: ${nombres(l.carnes, carnes)}`);
  if (p.shawarma)
    filas.push(`   Cremas: ${l.cremas.length ? nombres(l.cremas, cremas) : "ninguna"}`);
  for (const e of extras.filter((x) => l.extras.includes(x.id)))
    filas.push(`   Extra: ${e.nombre} (${soles(Math.round(e.precio * 100) * l.cantidad)})`);
  if (l.nota) filas.push(`   Nota: ${unaLinea(l.nota)}`);
  return filas;
}

/** Web desde la que se arma el pedido (solo en el navegador y solo en versión de prueba). */
export const origenWeb = () =>
  versionPrueba && typeof location !== "undefined" ? location.host : "";

export function armarMensaje(lineas: Linea[], d: Datos, origen = origenWeb()): string {
  const delivery = d.entrega === "delivery";
  const filas = [
    ...(origen ? ["*VERSIÓN DE PRUEBA*", `Web: ${origen}`] : []),
    `*Pedido ${negocio.nombre}*`,
    `Nombre: ${unaLinea(d.nombre)}`,
    `Entrega: ${delivery ? "Delivery" : "Recojo en tienda"}`,
  ];
  if (delivery) {
    filas.push(`Dirección: ${unaLinea(d.direccion)}`);
    if (unaLinea(d.referencia)) filas.push(`Referencia: ${unaLinea(d.referencia)}`);
  }
  filas.push("", ...lineas.flatMap(lineaDelMensaje), "");
  filas.push(`*Total productos: ${soles(Math.round(total(lineas) * 100))}*`);
  if (delivery) filas.push("Delivery: por confirmar");
  if (unaLinea(d.comentarios)) filas.push(`Comentarios: ${unaLinea(d.comentarios)}`);
  return filas.join("\n");
}

export const enlaceWhatsApp = (mensaje: string) =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
