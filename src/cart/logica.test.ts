import { test } from "node:test";
import assert from "node:assert/strict";
import {
  MAX_CANTIDAD,
  agregar,
  cambiarCantidad,
  quitar,
  recuperar,
  sinOpciones,
  total,
  unidades,
  type Linea,
} from "./logica.ts";

const con = (cambios = {}) => ({ ...sinOpciones(), ...cambios });

test("suma el ejemplo del brief: Triple con papas y una chicha", () => {
  let l: Linea[] = agregar([], "shawarma-triple", con({ cremas: ["ajo", "rocoto"], extras: ["papas"] }));
  l = agregar(l, "natural", con({ sabor: "Chicha morada" }));
  assert.equal(total(l), 27.5);
  assert.equal(unidades(l), 2);
});

test("las cuatro cremas no cuestan; la porción extra sí", () => {
  const todas = ["ajo", "tocino", "huancaina", "rocoto"];
  assert.equal(total(agregar([], "shawarma-pollo", con({ cremas: todas }))), 18);
  assert.equal(
    total(agregar([], "shawarma-pollo", con({ cremas: todas, extras: ["crema-ajo"] }))),
    20,
  );
});

test("opciones iguales en otro orden suman cantidad", () => {
  let l = agregar([], "shawarma-triple", con({ cremas: ["ajo", "rocoto"] }));
  l = agregar(l, "shawarma-triple", con({ cremas: ["rocoto", "ajo"] }), 2);
  assert.equal(l.length, 1);
  assert.equal(l[0].cantidad, 3);
  assert.equal(total(l), 60);
});

test("opciones distintas son líneas distintas", () => {
  let l = agregar([], "shawarma-mixto", con({ carnes: ["res", "cerdo"] }));
  l = agregar(l, "shawarma-mixto", con({ carnes: ["pollo", "res"] }));
  l = agregar(l, "shawarma-mixto", con({ carnes: ["pollo", "res"], nota: "sin cebolla" }));
  assert.equal(l.length, 3);
  assert.equal(total(l), 57);
});

test("limita la cantidad y permite quitar", () => {
  let l = agregar([], "aloe", sinOpciones());
  l = cambiarCantidad(l, l[0].clave, 99);
  assert.equal(l[0].cantidad, MAX_CANTIDAD);
  l = cambiarCantidad(l, l[0].clave, 0);
  assert.equal(l[0].cantidad, 1);
  assert.deepEqual(quitar(l, l[0].clave), []);
});

test("no arrastra errores de decimales", () => {
  const l = agregar([], "shawarma-pollo", con({ extras: ["papas"] }), 3);
  assert.equal(total(l), 61.5);
});

test("recupera el carrito y recalcula sin usar precios guardados", () => {
  const guardado = agregar([], "shawarma-triple", sinOpciones(), 2);
  const texto = JSON.stringify(guardado.map((x) => ({ ...x, precio: 1 })));
  assert.equal(total(recuperar(texto)), 40);
});

test("descarta datos dañados o productos que no se pueden pedir", () => {
  assert.deepEqual(recuperar("{no es json"), []);
  assert.deepEqual(recuperar('{"a":1}'), []);
  const base = { ...sinOpciones(), cantidad: 1 };
  assert.deepEqual(
    recuperar(
      JSON.stringify([
        null,
        { ...base, productoId: "no-existe" },
        { ...base, productoId: "shawarma-mixto", carnes: ["res"] },
        { ...base, productoId: "natural", sabor: "Fresa" },
        { ...base, productoId: "aloe", cantidad: -2 },
      ]),
    ),
    [],
  );
});

test("la promo guarda las carnes y cremas de cada shawarma", () => {
  const armados = [
    { carnes: ["res", "pollo"], cremas: ["ajo"] },
    { carnes: ["cerdo", "res"], cremas: [] },
  ];
  const l = agregar([], "promo-duo", con({ armados }));
  assert.equal(total(l), 45);
  assert.deepEqual(recuperar(JSON.stringify(l)), l);
  // Otra combinación es otra línea.
  assert.equal(agregar(l, "promo-duo", con({ armados: [armados[0], armados[0]] })).length, 2);
});

test("descarta una promo incompleta y conserva pedidos guardados antes", () => {
  const incompleta = agregar([], "promo-duo", con({ armados: [{ carnes: ["res"], cremas: [] }] }));
  assert.deepEqual(recuperar(JSON.stringify(incompleta)), []);
  const { armados, ...anterior } = agregar([], "shawarma-pollo", sinOpciones())[0];
  assert.equal(total(recuperar(JSON.stringify([anterior]))), 18);
});
