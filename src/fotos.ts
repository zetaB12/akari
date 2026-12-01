// Fotos de las tarjetas, por id de producto. Todas son REFERENCIALES.
// [REEMPLAZAR POR FOTOS REALES DE AKARI]
// Pollo, res y Triple salen de la imagen de referencia del rediseño.
import pollo from "./assets/carta/pollo.webp";
import res from "./assets/carta/res.webp";
import triple from "./assets/carta/triple.webp";
import cerdo from "./assets/carta/shawarma-cerdo.webp";
import mixto from "./assets/carta/shawarma-mixto.webp";
// Dominio público (CC0), recortada. Foto de Tet, Wikimedia Commons:
// https://commons.wikimedia.org/wiki/File:Shawarma_at_Restaurante_S%C3%ADria,_S%C3%A3o_Paulo,_Brazil.jpg
import resCerdo from "./assets/carta/shawarma-res-cerdo.webp";
import natural from "./assets/carta/natural.webp";
import gaseosa from "./assets/carta/gaseosa.webp";
import aloe from "./assets/carta/aloe.webp";
import agua from "./assets/carta/agua.webp";

export const fotos: Record<string, { src: string }> = {
  "shawarma-pollo": pollo,
  "shawarma-res": res,
  "shawarma-triple": triple,
  "shawarma-cerdo": cerdo,
  "shawarma-mixto": mixto,
  "shawarma-res-cerdo": resCerdo,
  "natural": natural,
  "gaseosa": gaseosa,
  "aloe": aloe,
  "agua": agua,
};
