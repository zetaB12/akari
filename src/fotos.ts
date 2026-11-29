// Fotos de las tarjetas, por id de producto. Se tomaron de la imagen de
// referencia del rediseño. [REEMPLAZAR POR FOTOS REALES DE AKARI]
// Un shawarma sin foto muestra el dibujo: nunca la foto de otro sabor.
import pollo from "./assets/carta/pollo.webp";
import res from "./assets/carta/res.webp";
import triple from "./assets/carta/triple.webp";

export const fotos: Record<string, { src: string }> = {
  "shawarma-pollo": pollo,
  "shawarma-res": res,
  "shawarma-triple": triple,
};
