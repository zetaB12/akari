# Landing de Akari con carta digital y pedido por WhatsApp

Actúa como director de arte y desarrollador frontend. Construye la landing de **Akari** con calidad de estudio: un concepto propio del negocio, sin look de plantilla ni de IA.

## 0. Cómo trabajar (obligatorio)

1. Revisa `public/images/` y `referencias/` antes de proponer nada. Describe qué muestra cada imagen y sus problemas.
2. Ejecuta `/impeccable init` (superficie: **brand / landing**) usando los datos de este documento. Si tu versión no tiene `init`, usa su comando equivalente de configuración.
3. Ejecuta `/impeccable shape landing` y presenta el plan de UX/UI. **PAUSA.**
4. Construye por fases y **detente al final de cada una** hasta que apruebe:
   - F1: tokens, tipografías y portada
   - F2: carta, hoja de producto y carrito
   - F3: datos del pedido y mensaje de WhatsApp
   - F4: carga inicial, resto de secciones y animaciones
5. En cada fase verifica con capturas en 390, 768, 1440 y 1920 px y haz una crítica honesta (`/impeccable critique`).
6. Al final: `/impeccable audit` y después `/impeccable polish`.
7. No inventes precios, direcciones, medios de pago, testimonios ni cifras. Lo que falte va entre [CORCHETES] y listado al final.

## 1. Negocio

- **Nombre:** Akari. Shawarma fusión árabe-peruana, Trujillo, Perú.
- **Eslogan:** "Tu Shawarma Favorito" (letrero y logo). La carta impresa dice "Shawarma Fusión". [CONFIRMAR ESLOGAN]
- **WhatsApp de pedidos:** +51 928 600 705
- **Instagram:** https://www.instagram.com/akarishawarmafusion/
- **Mapa:** https://maps.app.goo.gl/E3KLmUoJ1zReSmLWA
- **Horario:** 4:00 p. m. a 11:00 p. m. (según volante) [CONFIRMAR DÍAS]
- **Dirección:** [DIRECCIÓN]
- **Conversión única:** armar el pedido y enviarlo por WhatsApp, con delivery o recojo en tienda.
- **Voz:** cercana, peruana, con humor ligero. Ejemplos: "El trompo ya está girando", "¿Triple? Sabíamos", "Tu pedido sale calientito". Prohibido: "bienvenidos", "experiencia única", "descubre el sabor".

## 2. Concepto

**"El fuego que enciende el trompo."** Akari significa luz en japonés; aquí la luz es la brasa. El estilo oriental es **árabe**, no japonés: nada de katanas ni kanjis.

- **Firma:** el trompo de tres capas junto a la llama.
- **Motivo:** el corte diagonal del alfanje (cuchillo curvo).
- **Detalle oriental:** arcos árabes apuntados y grecas escalonadas como las del mural del local.

## 3. Colores (el rojo predomina)

```css
@theme {
  --color-rojo: #9e0f25; /* dominante: portada y cabeceras */
  --color-amarillo: #f7c61c; /* botón principal, franja de la carta, panel del pedido */
  --color-crema: #fff4d6; /* tarjetas y texto sobre rojo */
  --color-tinta: #2a0a10; /* texto principal y pie */
  --color-blanco: #ffffff; /* fondo de la carta */
  --color-brasa: #ef4b0d; /* solo fuego, brillos y detalles del logo */
  --color-rojo-hondo: #771005; /* sombras y estados activos */
  --color-wsp: #25d366; /* solo el botón de WhatsApp, texto #08210F */
}
```

Proporción orientativa: rojo 50 %, crema y blanco 30 %, amarillo 15 %, tinta y brasa 5 %. Contraste mínimo WCAG AA.

## 4. Tipografías

| Uso                                         | Fuente                        | Paquete                   |
| ------------------------------------------- | ----------------------------- | ------------------------- |
| Titulares, precios grandes, botón principal | **Lilita One** 400            | `@fontsource/lilita-one`  |
| Texto, botones y formularios                | **Nunito Sans** 400, 600, 800 | `@fontsource/nunito-sans` |
| Acento oriental, solo nombres de capítulo   | **Rakkas** 400                | `@fontsource/rakkas`      |

Escala con `clamp()`: H1 de 56 a 112 px (interlineado 0.98), H2 de 36 a 64 px, nombre de producto 24 px, texto 16 a 20 px. El logo se usa como imagen, nunca se redibuja con texto.

## 5. Referencias y qué tomar de cada una

| Referencia                     | Tomar                                                                                                                                                                                  |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| https://muahburgers.rayyan.pe/ | Marca protagonista, botón que se convierte en contador, barra flotante "N productos · total · Pedir", formulario corto (nombre, delivery o recojo, dirección, referencia, comentarios) |
| https://capullana.rayyan.pe/   | Botón "Mi pedido" fijo, armado del producto al hacer scroll, destacados, carta con categorías fijas                                                                                    |
| https://bajonazo.rayyan.pe/    | Selector visual en la portada que actualiza imagen y precio, secciones de carta con identidad, barra de pedido siempre visible                                                         |

No copies su diseño, textos ni imágenes: solo la arquitectura.

## 6. Arquitectura (de arriba abajo)

1. **Carga "El corte"** (máximo 2 s): fondo oscuro, se enciende la llama, aparece el trompo, un alfanje cruza en diagonal y la pantalla se abre en dos. Botón "Saltar", una vez por sesión, desactivada con `prefers-reduced-motion`.
2. **Cabecera:** logo, enlaces (La carta, Somos Akari, Ven) y botón "Mi pedido · N".
3. **Portada "Se enciende el fuego":** fondo rojo, H1 "Tu shawarma favorito", shawarma recortado sobre círculo amarillo dentro de un arco, botones "Pedir ahora" y "Ver la carta", horario. Selector Pollo / Res / Cerdo / Triple con precio y "Agregar".
4. **Destacados:** Shawarma Triple ("El más pedido") y promo Dúo Mixto [CONFIRMAR VIGENCIA].
5. **"Arma tu shawarma":** al bajar se apilan pan, carne, ensalada, papas al hilo y cremas (capas 2D en SVG o PNG, sin 3D pesado), con barra de progreso y botón a la carta.
6. **"Los maestros del fuego" (carta):** franja amarilla, categorías fijas (Shawarmas, Especialidades, Bebidas, Extras), tarjetas con tope en arco, en crema sobre blanco.
7. **"Somos Akari":** mural y local, texto sobre el shawarma y el equipo. Reconocimientos solo si se confirman [PREMIO Y AÑO].
8. **"Ven por el tuyo":** mapa (enlace), dirección, horario, delivery o recojo.
9. **Pie:** WhatsApp, Instagram, Trujillo.

**Celular:** barra inferior flotante y pedido en hoja a pantalla completa.
**PC (desde 1024 px):** portada en dos o tres columnas; carta a la izquierda y panel "Tu pedido" fijo a la derecha.

## 7. Carta (precios en soles, en `src/content.ts`)

**Los maestros del fuego**
| Producto | Descripción | Precio |
|---|---|---|
| Shawarma de Pollo | Jugosos cortes de pollo marinados, servidos con ensalada y papitas al hilo. | 18.00 |
| Shawarma de Cerdo | Cortes de cerdo con adobo especial, vegetales frescos y papitas al hilo. | 20.00 |
| Shawarma de Res | Res con sazón de la casa, vegetales frescos y nuestras clásicas papitas al hilo. | 21.00 [CONFIRMAR: cuesta más que el Triple] |

**Las especialidades**
| Producto | Descripción | Precio |
|---|---|---|
| Shawarma Mixto ("El equilibrado") | Combina tus dos carnes favoritas. | 19.00 [CONFIRMAR si admite Res + Cerdo] |
| Shawarma de Res y Cerdo ("Nuevo") | Una combinación potente para los que buscan sabor intenso. | 20.00 |
| Shawarma Triple ("El más pedido") | Pollo, res y cerdo en un solo bocado. | 20.00 |

**Bebidas**
| Producto | Opciones | Precio |
|---|---|---|
| Naturales 350 ml | Chicha morada, maracuyá, limonada rosa | 5.00 |
| Gaseosas | Coca-Cola, Inca Kola, [OTROS SABORES] | 4.00 |
| Crush / Fanta / Sprite | [QUÉ PRESENTACIÓN CUESTA CADA PRECIO] | 3.00 / 3.50 |
| Aloe coreano | [SABORES] | 10.00 |
| Agua San Luis / saborizadas 625 ml | [SABORES] | 3.00 |

**Extras**
| Producto | Opciones | Precio |
|---|---|---|
| Proteína adicional | Pollo, res o cerdo | 6.00 |
| Crema extra | Ajo, tocino, huancaína o rocoto | 2.00 |
| Papas al hilo | Porción extra | 2.50 |

**Promo Dúo Mixto:** 2 shawarmas mixtos + 2 chichas moradas, S/ 45.00 (por separado suman S/ 48.00). [CONFIRMAR VIGENCIA]

## 8. Carrito y pedido

- Al tocar un shawarma se abre una **hoja de producto**: carnes (Mixto: elegir 2), cremas [CUÁNTAS VAN INCLUIDAS], extras, nota, cantidad y subtotal.
- Dos productos iguales con opciones distintas son líneas distintas.
- Carrito: sumar, restar, quitar, total en vivo con `aria-live`, guardado en `localStorage` con `try/catch`.
- Datos: nombre (obligatorio), **Delivery** o **Recojo en tienda**, dirección (obligatoria en delivery), referencia, comentarios. Medios de pago: [MEDIOS DE PAGO]; no mostrar el campo hasta confirmarlos.
- Delivery: [ZONAS, COSTO Y PEDIDO MÍNIMO]. Mientras falte, decir "El costo de delivery se confirma por WhatsApp".
- Validaciones con mensajes claros junto a cada campo. Carrito vacío: botón desactivado.
- Envío con enlace `https://wa.me/51928600705?text=` + `encodeURIComponent(mensaje)`. No afirmar que el pedido fue enviado: el cliente debe pulsar enviar en WhatsApp. No vaciar el carrito automáticamente.

Formato del mensaje:

```
*Pedido Akari*
Nombre: [Nombre]
Entrega: Delivery
Dirección: [Dirección]
Referencia: [Referencia]

1 x Shawarma Triple: S/ 20.00
   Cremas: Ajo, Rocoto
   Extra: Papas al hilo (S/ 2.50)
1 x Chicha morada 350 ml: S/ 5.00

*Total productos: S/ 27.50*
Delivery: por confirmar
Comentarios: [Comentarios]
```

## 9. Imágenes (`public/images/`)

| Archivo       | Qué es              | Uso                         | Cuidado                                                       |
| ------------- | ------------------- | --------------------------- | ------------------------------------------------------------- |
| logo.png      | Logo circular       | Cabecera, carga, favicon    | Viene de una captura pequeña: pedir original [LOGO VECTORIAL] |
| wrap.webp     | Shawarma recortado  | Portada                     | Sale de un cartel; no mostrar grande en exceso                |
| trompo.webp   | Trompo recortado    | Carga y selector            | Fotograma de video                                            |
| trompo_pc.jpg | Trompo con parrilla | Fondo o sección de fuego    | Fotograma de video                                            |
| mural.jpg     | Mural del local     | Somos Akari                 |                                                               |
| letrero.jpg   | Fachada iluminada   | Ven por el tuyo, Open Graph | Recortar                                                      |
| carta.jpg     | Carta impresa       | Solo para verificar datos   | No publicar                                                   |

Videos originales (IMG_2996, 3001, 3003 y 3004.MOV): si están en la carpeta, convertir IMG_3003 a MP4 H.264 sin audio, con póster, para la portada o la sección de fuego. Faltan fotos individuales de cada producto: usar espacios bien diseñados, nunca fotos de stock.

## 10. Prohibido

Inter, Roboto, Poppins o Montserrat; emojis; filas de tres tarjetas iguales con ícono; degradados morados o azules; glassmorphism; sombras difusas enormes; fotos de stock; testimonios o cifras inventadas; elementos japoneses; animaciones sin propósito.

## 11. Técnica

- Vite + React + TypeScript + Tailwind CSS v4 + GSAP (ScrollTrigger). Si el proyecto ya tiene otro stack, respétalo.
- Un componente por sección, contenido editable en `src/content.ts`, lógica del carrito aislada y con pruebas de totales y mensaje.
- Accesible: teclado, foco visible, diálogos que atrapan el foco y cierran con Esc, objetivos táctiles de 44 px.
- Rendimiento: Lighthouse 90+, imágenes con dimensiones y carga diferida, animar solo `transform` y `opacity`.
- SEO: `lang="es-PE"`, título, descripción, Open Graph, JSON-LD de tipo `Restaurant` solo con datos confirmados.

## 12. Entrega

Resumen de decisiones, `tsc --noEmit` y consola sin errores, lista de [PENDIENTES] con su archivo e instrucciones para publicar en Vercel o Netlify.

**Empieza ahora por los pasos 1 a 3 y detente.**
