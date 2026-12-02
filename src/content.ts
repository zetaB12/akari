// Contenido editable de la web. Lo que va entre [CORCHETES] está sin confirmar.

export const negocio = {
  nombre: "Akari",
  descripcion:
    "Shawarma fusión árabe-peruana en Trujillo. Arma tu pedido y envíalo por WhatsApp.",
  // [CONFIRMAR DÍAS]
  horario: "4:00 p. m. a 11:00 p. m.",
  ciudad: "Trujillo",
  whatsapp: "51928600705",
  instagram: "https://www.instagram.com/akarishawarmafusion/",
  // Sin enlace, su icono del pie se muestra pero no se puede tocar.
  tiktok: "https://www.tiktok.com/@akarishawarmafusion",
  facebook: "https://www.facebook.com/akari.shawarmafusion",
  mapa: "https://maps.app.goo.gl/E3KLmUoJ1zReSmLWA",
  // Mapa de la sección "Ven por el tuyo"; la dirección es la que abre el enlace de arriba.
  mapaIncrustado:
    "https://www.google.com/maps?q=Akari+Shawarma+Fusi%C3%B3n,+Av.+F%C3%A1tima+625,+Trujillo+13008&hl=es&z=17&output=embed",
  direccion: "Av. Fátima 625",
};

// Mientras la web sea una prueba (aún no es del negocio), cada pedido sale marcado
// con "VERSIÓN DE PRUEBA" y la web de la que viene. Pon false al entregarla.
export const versionPrueba = true;

export const promo = {
  // [CONFIRMAR VIGENCIA] Se muestra solo al cambiar activa a true.
  activa: true,
  id: "promo-duo",
  nombre: "Dúo Mixto",
  detalle: "2 shawarmas mixtos y 2 chichas moradas.",
  precio: 45,
};

export const somos = {
  texto:
    "En Akari preparamos cada shawarma con ingredientes de calidad, recetas propias y mucha pasión por la buena comida.",
  pendiente: "[HISTORIA Y EQUIPO]",
};

export const enlaces = [
  { texto: "La carta", href: "#carta" },
  { texto: "Nosotros", href: "#somos" },
  { texto: "Ubicación", href: "#ven" },
];

export const portada = {
  altVideo: "Un cuchillo corta láminas de carne de un trompo que se asa junto al fuego.",
  titular: "Tu shawarma favorito", // [CONFIRMAR ESLOGAN]
  apoyo: "El trompo ya está girando.",
  entrega: "Delivery o recojo en tienda. Pides por WhatsApp.",
  altShawarma:
    "Shawarma de Akari cortado, con carne, ensalada y verduras a la vista",
};

export const formatoSoles = (monto: number) => `S/ ${monto.toFixed(2)}`;

/* ---------- Carta ---------- */

export const carnes = [
  { id: "pollo", nombre: "Pollo" },
  { id: "res", nombre: "Res" },
  { id: "cerdo", nombre: "Cerdo" },
] as const;

// El cliente escoge las que quiera, sin costo.
export const cremas = [
  { id: "ajo", nombre: "Ajo" },
  { id: "tocino", nombre: "Tocino" },
  { id: "huancaina", nombre: "Huancaína" },
  { id: "rocoto", nombre: "Rocoto" },
] as const;

export interface Extra {
  id: string;
  grupo: "proteina" | "crema" | "papas";
  nombre: string;
  precio: number;
}

export const extras: Extra[] = [
  ...carnes.map((c) => ({
    id: `proteina-${c.id}`,
    grupo: "proteina" as const,
    nombre: `Proteína adicional: ${c.nombre.toLowerCase()}`,
    precio: 6,
  })),
  ...cremas.map((c) => ({
    id: `crema-${c.id}`,
    grupo: "crema" as const,
    nombre: `Porción extra de crema: ${c.nombre.toLowerCase()}`,
    precio: 2,
  })),
  { id: "papas", grupo: "papas", nombre: "Papas al hilo", precio: 2.5 },
];

export type CategoriaId = "shawarmas" | "especialidades" | "bebidas" | "extras";

export const categorias: { id: CategoriaId; nombre: string }[] = [
  { id: "shawarmas", nombre: "Shawarmas" },
  { id: "especialidades", nombre: "Especialidades" },
  { id: "bebidas", nombre: "Bebidas" },
  { id: "extras", nombre: "Extras" },
];

export interface Producto {
  id: string;
  /** "promo" no sale en las tarjetas: se pide desde su banner. */
  categoria: Exclude<CategoriaId, "extras"> | "promo";
  nombre: string;
  descripcion: string;
  /** Sin precio: no se puede agregar hasta confirmarlo. */
  precio?: number;
  /** Texto de precio cuando falta confirmarlo. */
  precioTexto?: string;
  etiqueta?: string;
  shawarma?: boolean;
  /** Cantidad de carnes que escoge el cliente. */
  eligeCarnes?: number;
  /** Promo con varios shawarmas: de cada uno se escogen solo las cremas. */
  combo?: { shawarmas: number; incluye: string };
  /** Sabores confirmados entre los que hay que escoger. */
  sabores?: string[];
  /** Nombre en el mensaje cuando hay sabor. */
  nombreConSabor?: string;
  /** Sabores que no cuestan lo mismo que `precio`. */
  preciosPorSabor?: Record<string, number>;
}

export const productos: Producto[] = [
  {
    id: promo.id,
    categoria: "promo",
    nombre: promo.nombre,
    descripcion: promo.detalle,
    // Con la promo apagada no se puede pedir y sale de los carritos guardados.
    precio: promo.activa ? promo.precio : undefined,
    combo: { shawarmas: 2, incluye: "2 chichas moradas" },
  },
  {
    id: "shawarma-pollo",
    categoria: "shawarmas",
    nombre: "Shawarma de Pollo",
    descripcion:
      "Jugosos cortes de pollo marinados, servidos con ensalada y papitas al hilo.",
    precio: 18,
    shawarma: true,
  },
  {
    id: "shawarma-cerdo",
    categoria: "shawarmas",
    nombre: "Shawarma de Cerdo",
    descripcion:
      "Cortes de cerdo con adobo especial, vegetales frescos y papitas al hilo.",
    precio: 20,
    shawarma: true,
  },
  {
    id: "shawarma-res",
    categoria: "shawarmas",
    nombre: "Shawarma de Res",
    descripcion:
      "Res con sazón de la casa, vegetales frescos y nuestras clásicas papitas al hilo.",
    precio: 21, // [CONFIRMAR: cuesta más que el Triple]
    shawarma: true,
  },
  {
    id: "shawarma-triple",
    categoria: "especialidades",
    nombre: "Shawarma Triple",
    descripcion: "Pollo, res y cerdo en un solo bocado.",
    precio: 20,
    etiqueta: "El más pedido",
    shawarma: true,
  },
  {
    id: "shawarma-mixto",
    categoria: "especialidades",
    nombre: "Shawarma Mixto",
    descripcion: "Combina tus dos carnes favoritas.",
    precio: 19,
    etiqueta: "El equilibrado",
    shawarma: true,
    eligeCarnes: 2,
  },
  {
    id: "shawarma-res-cerdo",
    categoria: "especialidades",
    nombre: "Shawarma de Res y Cerdo",
    descripcion: "Una combinación potente para los que buscan sabor intenso.",
    precio: 20,
    etiqueta: "Nuevo",
    shawarma: true,
  },
  {
    id: "natural",
    categoria: "bebidas",
    nombre: "Naturales 350 ml",
    descripcion: "Chicha morada, maracuyá o limonada rosa.",
    precio: 5,
    sabores: ["Chicha morada", "Maracuyá", "Limonada rosa"],
    nombreConSabor: "{sabor} 350 ml",
  },
  {
    id: "agua",
    categoria: "bebidas",
    nombre: "Agua San Luis o saborizada 625 ml",
    descripcion: "Variedad de sabores.", // [SABORES]
    precio: 3,
  },
  {
    id: "aloe",
    categoria: "bebidas",
    nombre: "Aloe coreano",
    descripcion: "Varios sabores refrescantes.", // [SABORES]
    precio: 10,
  },
  {
    id: "gaseosa",
    categoria: "bebidas",
    nombre: "Gaseosas",
    descripcion: "Coca-Cola, Inca Kola, Crush, Fanta o Sprite.", // [OTROS SABORES]
    precio: 4,
    sabores: ["Coca-Cola", "Inca Kola", "Crush", "Fanta", "Sprite"],
    nombreConSabor: "{sabor}",
    preciosPorSabor: { Crush: 3, Fanta: 3.5, Sprite: 3.5 },
  },
];

export const productoPorId = (id: string) => productos.find((p) => p.id === id);

export const textosPedido = {
  delivery: "El costo de delivery se confirma por WhatsApp.",
  vacio: "Tu pedido está vacío. El trompo ya está girando.",
  agregadoTriple: "¿Triple? Sabíamos.",
};
