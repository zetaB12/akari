# Product

<!-- impeccable:product-schema 1 -->

Fuente: `brief/PROMPT-AKARI.md` (brief del proyecto), `src/content.ts` (datos vigentes), las imágenes de `src/assets/` y `referencias/`. Si el brief y `src/content.ts` difieren, manda `src/content.ts`. Lo que va entre [CORCHETES] no está confirmado. Actualizado el 2026-12-02.

## Platform

web

## Users

Clientes que quieren pedir shawarma de Akari en Trujillo, con delivery o recojo en tienda. Desde la web arman el pedido y lo envían por WhatsApp.

Supuesto por confirmar: la mayoría llega desde el celular.

## Product Purpose

Landing de Akari con carta digital. Conversión única: armar el pedido y enviarlo por WhatsApp. La web no confirma el envío: el cliente debe pulsar enviar en WhatsApp.

Número: `src/content.ts` usa +51 942 768 787; el brief decía +51 928 600 705. [CONFIRMAR NÚMERO DE PEDIDOS]

## Positioning

Akari: shawarma fusión árabe-peruana en Trujillo, Perú. El Shawarma Triple (pollo, res y cerdo) figura en la carta como "El más pedido".

## Operating Context

- Horario: 4:00 p. m. a 11:00 p. m. (según volante) [CONFIRMAR DÍAS]
- Dirección: Av. Fátima 625, Trujillo (en `src/content.ts`; el mapa incrustado de "Ven por el tuyo" la usa). [CONFIRMAR]
- Mapa: https://maps.app.goo.gl/E3KLmUoJ1zReSmLWA
- Instagram: https://www.instagram.com/akarishawarmafusion/ (la carta impresa dice @AkariShawarma) [CONFIRMAR USUARIO]
- TikTok y Facebook: enlaces en `src/content.ts` y en el pie. Un icono sin enlace se muestra pero no se puede tocar.
- Delivery: [ZONAS, COSTO Y PEDIDO MÍNIMO]. Mientras falte: "El costo de delivery se confirma por WhatsApp".

## Capabilities and Constraints

- Carta, precios, opciones, carrito, validaciones y formato del mensaje: secciones 7 y 8 del brief. Los precios van en soles en `src/content.ts`.
- Cremas: el cliente escoge las que quiera entre ajo, tocino, huancaína y rocoto, sin costo; los S/ 2.00 son por una porción adicional. El Mixto admite cualquier par, incluido Res + Cerdo, a S/ 19.00 (confirmado por el usuario el 2026-11-27).
- Gaseosas (confirmado por el usuario el 2026-11-29): Coca-Cola e Inca Kola S/ 4.00, Crush S/ 3.00, Fanta y Sprite S/ 3.50.
- Pendientes: [MEDIOS DE PAGO] (no mostrar el campo hasta confirmarlos), [PRECIO DE RES: 21.00, más que el Triple], [OTROS SABORES DE GASEOSA], [SABORES DE ALOE Y AGUAS], [VIGENCIA DE LA PROMO DÚO MIXTO, S/ 45.00], [NÚMERO DE WHATSAPP], [ESLOGAN], [HISTORIA Y EQUIPO] (el texto de "Más que un shawarma" es provisional).
- Decisión abierta: el botón de "Pide el tuyo ahora" dice "Pedir por WhatsApp" pero lleva a la carta, no a WhatsApp. Cambiar el texto a "Ver la carta" o enlazar a WhatsApp.
- Stack existente: Astro 7, React (solo las islas del pedido), TypeScript y Tailwind CSS v4, con `pnpm`. El brief y el README mencionan GSAP, pero no está instalado ni se usa: las animaciones son CSS y Web Animations API.
- Promo Dúo Mixto (S/ 45.00): se enciende con `promo.activa` en `src/content.ts`. [CONFIRMAR VIGENCIA]
- Naturales de 350 ml con sabor a escoger: chicha morada, maracuyá o limonada rosa.
- El brief fija arquitectura, fases con pausa, rendimiento (Lighthouse 90+) y SEO (`es-PE`, Open Graph, JSON-LD `Restaurant` solo con datos confirmados).

## Brand Commitments

- Nombre: Akari. Eslogan: "Tu Shawarma Favorito" (letrero y logo); la carta impresa dice "Shawarma Fusión". [CONFIRMAR ESLOGAN]
- El logo se usa como imagen, nunca se redibuja con texto. [LOGO VECTORIAL]
- Voz: cercana, peruana, con humor ligero. Ejemplos: "El trompo ya está girando", "¿Triple? Sabíamos", "Tu pedido sale calientito". Prohibido: "bienvenidos", "experiencia única", "descubre el sabor".
- La dirección visual vigente es "Street Food moderno" (ver `DESIGN.md`), pedida por el usuario el 2026-11-29; reemplaza el concepto y los colores del brief. El estilo oriental es árabe, no japonés.
- Firma de la agencia: la web carga `https://neal.pe/signature.js` (en `src/layouts/Base.astro`, con `data-intro`, `data-after="#carga"` y `data-avoid=".barra-flotante"`). Muestra abajo a la izquierda la etiqueta "Web por NEAL.PE" y, a su lado, un botón de WhatsApp del desarrollador. Es un script externo, no parte del diseño de Akari.

## Evidence on Hand

- Imágenes en `src/assets/`: `logo.svg`, `logo-pie.webp` (tronco recoloreado como el logo), `letrero.jpg`, dibujos (`elegir-shawarma.svg`, `moto-reparto.svg`) y `carta/` con las fotos de producto. `public/` tiene solo favicons, `og.jpg` y `video/`. La carpeta `public/images/` ya no existe y `mural.jpg` se eliminó. La carta impresa está en `referencias/carta.jpg` (solo para verificar datos; no publicar).
- Videos de portada en `public/video/` (`hero-pc` y `hero-movil`, en MP4 y WebP). Las fotos de pollo, res, Triple y la mano (`src/assets/carta/`) salen de la imagen de referencia del rediseño, no de una sesión confirmada de Akari. [REEMPLAZAR POR FOTOS REALES] La del Triple muestra queso, que la carta no menciona.
- Sin uso: `src/assets/mano-shawarma.webp`.
- No hay testimonios, cifras ni reconocimientos confirmados [PREMIO Y AÑO].

## Product Principles

1. Todo conduce a armar el pedido y enviarlo por WhatsApp.
2. Solo datos confirmados; lo que falta se marca, no se inventa.
3. El material es el real de Akari.
4. La web dice con exactitud qué pasa con el pedido.

## Accessibility & Inclusion

WCAG AA, uso completo con teclado, foco visible, diálogos que atrapan el foco y cierran con Esc, objetivos táctiles de 44 px, total con `aria-live` y respeto a `prefers-reduced-motion`.
