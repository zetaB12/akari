import { test } from "node:test";
import assert from "node:assert/strict";
import { agregar, sinOpciones, type Linea } from "./logica.ts";
import { armarMensaje, datosVacios, enlaceWhatsApp, validar } from "./mensaje.ts";

const con = (cambios = {}) => ({ ...sinOpciones(), ...cambios });
const ejemplo = (): Linea[] => {
  const l = agregar([], "shawarma-triple", con({ cremas: ["ajo", "rocoto"], extras: ["papas"] }));
  return agregar(l, "natural", con({ sabor: "Chicha morada" }));
};

test("el mensaje sigue el formato del brief", () => {
  const mensaje = armarMensaje(ejemplo(), {
    nombre: "Ana",
    entrega: "delivery",
    direccion: "Calle 1",
    referencia: "Puerta azul",
    comentarios: "Tocar el timbre",
  });
  assert.equal(
    mensaje,
    [
      "*Pedido Akari*",
      "Nombre: Ana",
      "Entrega: Delivery",
      "Dirección: Calle 1",
      "Referencia: Puerta azul",
      "",
      "1 x Shawarma Triple: S/ 20.00",
      "   Cremas: Ajo, Rocoto",
      "   Extra: Papas al hilo (S/ 2.50)",
      "1 x Chicha morada 350 ml: S/ 5.00",
      "",
      "*Total productos: S/ 27.50*",
      "Delivery: por confirmar",
      "Comentarios: Tocar el timbre",
    ].join("\n"),
  );
});

test("en recojo no van dirección, referencia ni costo de delivery", () => {
  const m = armarMensaje(ejemplo(), {
    ...datosVacios,
    nombre: "Ana",
    entrega: "recojo",
    direccion: "no debe salir",
    referencia: "tampoco",
  });
  assert.match(m, /Entrega: Recojo en tienda/);
  assert.doesNotMatch(m, /Dirección|Referencia|Delivery|Comentarios/);
});

test("los montos de cada línea suman el total con varias unidades", () => {
  const l = agregar([], "shawarma-mixto", con({ carnes: ["res", "cerdo"], extras: ["papas"] }), 2);
  const m = armarMensaje(l, { ...datosVacios, nombre: "Ana", entrega: "recojo" });
  assert.match(m, /2 x Shawarma Mixto: S\/ 38\.00/);
  assert.match(m, /Extra: Papas al hilo \(S\/ 5\.00\)/);
  assert.match(m, /\*Total productos: S\/ 43\.00\*/);
});

test("un campo con saltos de línea no rompe el mensaje", () => {
  const m = armarMensaje(ejemplo(), {
    ...datosVacios,
    nombre: "Ana\n*Total productos: S/ 0.00*",
    entrega: "recojo",
  });
  assert.equal(m.split("\n")[1], "Nombre: Ana *Total productos: S/ 0.00*");
});

test("exige nombre, entrega y dirección solo en delivery", () => {
  assert.deepEqual(Object.keys(validar(datosVacios)), ["nombre", "entrega"]);
  assert.deepEqual(Object.keys(validar({ ...datosVacios, nombre: "  ", entrega: "delivery" })), [
    "nombre",
    "direccion",
  ]);
  assert.deepEqual(validar({ ...datosVacios, nombre: "Ana", entrega: "recojo" }), {});
});

test("el enlace codifica el mensaje completo", () => {
  const texto = "*Pedido Akari*\nCremas: Ajo & Rocoto #1";
  const url = new URL(enlaceWhatsApp(texto));
  assert.equal(url.host + url.pathname, "wa.me/51928600705");
  assert.equal(url.searchParams.get("text"), texto);
});

test("cada gaseosa cobra el precio de su sabor", () => {
  let l: Linea[] = [];
  for (const sabor of ["Coca-Cola", "Inca Kola", "Crush", "Fanta", "Sprite"])
    l = agregar(l, "gaseosa", con({ sabor }), 2);
  const m = armarMensaje(l, { ...datosVacios, nombre: "Ana", entrega: "recojo" });
  assert.match(m, /2 x Coca-Cola: S\/ 8\.00/);
  assert.match(m, /2 x Inca Kola: S\/ 8\.00/);
  assert.match(m, /2 x Crush: S\/ 6\.00/);
  assert.match(m, /2 x Fanta: S\/ 7\.00/);
  assert.match(m, /2 x Sprite: S\/ 7\.00/);
  assert.match(m, /\*Total productos: S\/ 36\.00\*/);
});

test("la promo detalla cada shawarma en el mensaje", () => {
  const l = agregar([], "promo-duo", con({
    armados: [
      { cremas: ["ajo"] },
      { cremas: [] },
    ],
  }));
  const m = armarMensaje(l, { ...datosVacios, nombre: "Ana", entrega: "recojo" });
  assert.match(m, /1 x Dúo Mixto: S\/ 45\.00/);
  assert.match(m, /Shawarma 1 \(cremas: Ajo\)/);
  assert.match(m, /Shawarma 2 \(cremas: ninguna\)/);
  assert.match(m, /Incluye: 2 chichas moradas/);
});

const NL = String.fromCharCode(10);
test("en versión de prueba el mensaje empieza con la web de origen", () => {
  const datos = { ...datosVacios, nombre: "Ana", entrega: "recojo" as const };
  const lineas = agregar([], "shawarma-triple", con());
  const mensaje = armarMensaje(lineas, datos, "akari.neal.pe");
  assert.deepEqual(mensaje.split(NL).slice(0, 3), ["*VERSIÓN DE PRUEBA*", "Web: akari.neal.pe", "*Pedido Akari*"]);
  assert.equal(armarMensaje(lineas, datos, "").split(NL)[0], "*Pedido Akari*");
});
