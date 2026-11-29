// Fotos de las tarjetas, por id de producto. Todas son REFERENCIALES.
// [REEMPLAZAR POR FOTOS REALES DE AKARI]
// Pollo, res y Triple salen de la imagen de referencia del rediseño; las demás,
// de internet con licencia libre (créditos abajo, obligatorios en CC BY y BY-SA).
import pollo from "./assets/carta/pollo.webp";
import res from "./assets/carta/res.webp";
import triple from "./assets/carta/triple.webp";
import cerdo from "./assets/carta/shawarma-cerdo.webp";
import mixto from "./assets/carta/shawarma-mixto.webp";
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

/** Fotos de internet, recortadas y ajustadas para la tarjeta. */
export const creditosFotos = [
  {"productoId": "shawarma-cerdo", "titulo": "Mix Gyros (Chicken & Pork) Pitta Wrap - Montague Gyros 2025-12-06", "autor": "Andy Li", "pagina": "https://commons.wikimedia.org/wiki/File:Mix_Gyros_(Chicken_%26_Pork)_Pitta_Wrap_-_Montague_Gyros_2025-12-06.jpg", "licencia": "CC0 1.0", "enlaceLicencia": "https://creativecommons.org/publicdomain/zero/1.0/"},
  {"productoId": "shawarma-mixto", "titulo": "Handmade Chicken Shawarma Wrap - Lavash", "autor": "Andy Li", "pagina": "https://commons.wikimedia.org/wiki/File:Handmade_Chicken_Shawarma_Wrap_-_Lavash.jpg", "licencia": "CC0 1.0", "enlaceLicencia": "https://creativecommons.org/publicdomain/zero/1.0/"},
  {"productoId": "shawarma-res-cerdo", "titulo": "Shawarma-sandwich-01", "autor": "Vera Yu and David Li", "pagina": "https://commons.wikimedia.org/wiki/File:Shawarma-sandwich-01.jpg", "licencia": "CC BY 2.0", "enlaceLicencia": "https://creativecommons.org/licenses/by/2.0/"},
  {"productoId": "natural", "titulo": "Chicha Morada 2017", "autor": "young shanahan from Bogotá, Colombia", "pagina": "https://commons.wikimedia.org/wiki/File:Chicha_Morada_2017.jpg", "licencia": "CC BY 2.0", "enlaceLicencia": "https://creativecommons.org/licenses/by/2.0/"},
  {"productoId": "gaseosa", "titulo": "Bottle and glass of inca kola", "autor": "User Salimfadhley on en.wikipedia", "pagina": "https://commons.wikimedia.org/wiki/File:Bottle_and_glass_of_inca_kola.jpg", "licencia": "CC BY-SA 3.0", "enlaceLicencia": "https://creativecommons.org/licenses/by-sa/3.0/"},
  {"productoId": "gaseosa", "titulo": "Bottles of Fanta and Sprite in the 千葉火鍋斗六尊爵館 20130118", "autor": "褒忠國中 雲端網", "pagina": "https://commons.wikimedia.org/wiki/File:Bottles_of_Fanta_and_Sprite_in_the_%E5%8D%83%E8%91%89%E7%81%AB%E9%8D%8B%E6%96%97%E5%85%AD%E5%B0%8A%E7%88%B5%E9%A4%A8_20130118.jpg", "licencia": "CC BY 2.0", "enlaceLicencia": "https://creativecommons.org/licenses/by/2.0/"},
  {"productoId": "aloe", "titulo": "Aloe Vera juice", "autor": "Gareth.D.Jones", "pagina": "https://www.flickr.com/photos/54517346@N06/5064298515", "licencia": "CC BY 2.0", "enlaceLicencia": "https://creativecommons.org/licenses/by/2.0/"},
  {"productoId": "agua", "titulo": "Water bottle in room", "autor": "LilGoober4u", "pagina": "https://commons.wikimedia.org/wiki/File:Water_bottle_in_room.jpg", "licencia": "CC BY-SA 4.0", "enlaceLicencia": "https://creativecommons.org/licenses/by-sa/4.0/"},
];
