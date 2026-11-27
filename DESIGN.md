---
name: Akari
description: "El fuego que enciende el trompo: rojo dominante, arco árabe apuntado y el shawarma real."
colors:
  rojo: "#9e0f25"
  amarillo: "#f7c61c"
  crema: "#fff4d6"
  tinta: "#2a0a10"
  blanco: "#ffffff"
  brasa: "#ef4b0d"
  rojo-hondo: "#771005"
  wsp: "#25d366"
  wsp-tinta: "#08210f"
typography:
  display:
    fontFamily: "Lilita One, sans-serif"
    fontSize: "clamp(3.5rem, 1.9rem + 5vw, 7rem)"
    fontWeight: 400
    lineHeight: 0.98
  headline:
    fontFamily: "Lilita One, sans-serif"
    fontSize: "clamp(2.25rem, 1.5rem + 2.4vw, 4rem)"
    fontWeight: 400
    lineHeight: 1
  chapter:
    fontFamily: "Rakkas, serif"
    fontSize: "clamp(2.25rem, 1.5rem + 2.4vw, 4rem)"
    fontWeight: 400
    lineHeight: 1.25
  section-title:
    fontFamily: "Lilita One, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 400
  title:
    fontFamily: "Lilita One, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.25
  action:
    fontFamily: "Lilita One, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: "Nunito Sans, sans-serif"
    fontSize: "clamp(1rem, 0.92rem + 0.3vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'lnum'"
  label:
    fontFamily: "Nunito Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
rounded:
  check: "0.375rem"
  sm: "0.5rem"
  field: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  sheet: "1.75rem"
  panel: "3rem"
  pill: "999px"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  section: "3.5rem"
  section-wide: "5rem"
components:
  button-primary:
    backgroundColor: "{colors.amarillo}"
    textColor: "{colors.tinta}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.75rem"
    height: "3.25rem"
  button-secondary:
    textColor: "{colors.crema}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.75rem"
    height: "3.25rem"
  button-secondary-hover:
    backgroundColor: "{colors.rojo-hondo}"
  button-solid-red:
    backgroundColor: "{colors.rojo}"
    textColor: "{colors.crema}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.75rem"
    height: "3.25rem"
  button-whatsapp:
    backgroundColor: "{colors.wsp}"
    textColor: "{colors.wsp-tinta}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.75rem"
    height: "3.25rem"
  button-add-round:
    backgroundColor: "{colors.rojo}"
    textColor: "{colors.crema}"
    rounded: "{rounded.pill}"
    size: "3rem"
  button-add-round-active:
    backgroundColor: "{colors.rojo-hondo}"
  meat-option:
    textColor: "{colors.crema}"
    typography: "{typography.label}"
    rounded: "1.5rem 1.5rem 0.5rem 0.5rem"
    height: "3rem"
  meat-option-selected:
    backgroundColor: "{colors.crema}"
    textColor: "{colors.tinta}"
  category-tab:
    textColor: "{colors.rojo}"
    typography: "{typography.label}"
    rounded: "1.5rem 1.5rem 0.5rem 0.5rem"
    padding: "0 1rem"
    height: "2.75rem"
  category-tab-active:
    backgroundColor: "{colors.rojo}"
    textColor: "{colors.crema}"
  product-card:
    backgroundColor: "{colors.crema}"
    textColor: "{colors.tinta}"
    rounded: "0 0 1rem 1rem"
    padding: "0.25rem 1.25rem 1.25rem"
  badge:
    backgroundColor: "{colors.rojo}"
    textColor: "{colors.crema}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.125rem 0.75rem"
  input:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.field}"
    padding: "0.625rem 0.75rem"
    height: "3rem"
  order-panel:
    backgroundColor: "{colors.amarillo}"
    textColor: "{colors.tinta}"
    rounded: "3rem 3rem 1rem 1rem"
    padding: "1.5rem 0.375rem 0.5rem"
  toast:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.crema}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0.75rem"
---

# Design System: Akari

## Overview

**Creative North Star: "El fuego que enciende el trompo"**

Akari significa luz en japonés, pero aquí la luz es la brasa, y el estilo oriental es árabe. El rojo ocupa la página y es el fondo de partida; la crema, el amarillo y el blanco abren bandas claras donde se lee, se elige y se pide. La comida y el local se muestran con fotos reales de Akari.

La identidad sale de tres formas: el arco apuntado, la greca escalonada como la del mural y el corte diagonal del alfanje. El arco enmarca fotos y la portada, y su tope remata cada tarjeta de producto. La greca y el corte separan secciones. Los controles son grandes, redondeados y de texto en peso fuerte, pensados para el dedo.

La voz visual es cercana, peruana y con humor ligero: titulares gruesos en Lilita One, lectura en Nunito Sans y Rakkas reservada para los nombres de capítulo.

**Key Characteristics:**
- Rojo dominante, con bandas de crema, amarillo, blanco y tinta.
- Arco apuntado, greca escalonada y corte de alfanje como geometría propia.
- Fotografía real de Akari: shawarma, trompo, quemadores, mural y letrero.
- Superficies planas, separadas por color y silueta.
- Texto mínimo de 1rem y controles de al menos 2.75rem de alto.

## Colors

Paleta cálida de puesto de shawarma: rojo, amarillo, crema y tinta rojiza, con la brasa como luz.

### Primary
- **Rojo Akari** (`rojo`): fondo del cuerpo, cabecera, portada y capítulos; cabeceras de hoja y pedido. Sobre claro es el color de títulos de capítulo, precios, etiquetas, botón sólido y selección marcada.

### Secondary
- **Amarillo de acción** (`amarillo`): botón principal (Agregar y barra de pedido), banda de cabecera de la carta, panel del pedido en escritorio y bloque de promo. También es el círculo y el filete del arco de la portada, la frase de apoyo y los títulos de capítulo sobre rojo, y el color de selección de texto.

### Tertiary
- **Brasa** (`brasa`): solo fuego y brillos: el resplandor del arco de la portada, el brillo inferior de la ventana del asador y el brillo del logo en la carga.
- **Verde WhatsApp** (`wsp`) y **tinta WhatsApp** (`wsp-tinta`): exclusivos del botón "Enviar por WhatsApp".

### Neutral
- **Crema** (`crema`): texto y foco sobre rojo; tarjetas, hojas, caja de precio y secciones claras.
- **Tinta** (`tinta`): texto sobre claro, bordes de campos y opciones, pie, barra móvil, avisos y velo de los diálogos al 72%.
- **Blanco** (`blanco`): fondo de la carta y de los campos de formulario.
- **Rojo hondo** (`rojo-hondo`): interior del arco, estados hover y activos sobre rojo, pista de la barra de progreso y barra de desplazamiento.

### Named Rules
**La regla de la brasa.** La brasa es luz, nunca un color de interfaz: no va en texto, botones ni fondos de sección.

**La regla del verde.** El verde aparece una sola vez, en el botón que envía el pedido por WhatsApp.

**La regla del foco.** El foco es un contorno de 3px separado 3px: crema sobre fondos oscuros, tinta dentro de superficies claras (`sobre-claro`).

## Typography

**Display Font:** Lilita One (con sans-serif)
**Body Font:** Nunito Sans (con sans-serif), pesos 400, 600 y 800
**Chapter Font:** Rakkas (con serif)

**Character:** Lilita One da el golpe de rótulo, Nunito Sans mantiene la lectura redonda y clara, y Rakkas aporta el trazo árabe en dosis pequeñas. Las tres se sirven desde el propio proyecto.

### Hierarchy
- **Display** (`display`): el H1 de la portada. Desde 1280px usa `clamp(4.5rem, 5.4vw, 5.25rem)` para quedar en dos líneas.
- **Headline** (`headline`): titular del destacado.
- **Chapter** (`chapter`): nombres de capítulo. En rojo sobre claro, en amarillo sobre rojo.
- **Section title** (`section-title`): categorías de la carta, "Tu pedido" y nombre en la hoja de producto.
- **Title** (`title`): nombres de producto, "Elige tu carne" y datos del local.
- **Action** (`action`): botón principal, "Continuar con mis datos" y subtítulos de la hoja.
- **Body** (`body`): lectura, de 16 a 20px. Los párrafos largos se limitan a 60ch.
- **Label** (`label`): navegación, opciones, etiquetas y enlaces en peso 800, sin mayúsculas forzadas.

Los precios van en Lilita One con cifras tabulares, en rojo sobre crema; crecen según su jerarquía (1.5rem en tarjeta, 2.25rem en el selector, 3rem en destacado y promo). Los títulos se equilibran en líneas (`text-wrap: balance`).

### Named Rules
**La regla de Rakkas.** Rakkas se usa solo en nombres de capítulo ("Los maestros del fuego", "Arma tu shawarma", "Somos Akari", "Ven por el tuyo").

**La regla del peso real.** Lilita One y Rakkas van siempre en 400.

**La regla del 1rem.** Ningún texto de la interfaz baja de 1rem.

## Layout

Un contenedor único centrado, de 90rem como máximo y con margen lateral `clamp(1rem, 4vw, 4rem)`. La página es una secuencia de bandas de color a todo el ancho. El respiro vertical habitual es de 3.5rem en celular y 5rem desde 768px; Somos usa 4rem y 6rem.

- **Base (celular):** una columna. En la portada: titular, arco, cuatro carnes en una fila, precio con Agregar y después las acciones secundarias.
- **Desde 768px:** portada en dos columnas, con texto y selector junto al arco; el selector pasa a dos por dos; destacado, Somos y Arma van a dos columnas. La cabecera sube de 5rem a 6.5rem y muestra la navegación.
- **Desde 1024px:** la carta suma el panel de pedido fijo a la derecha (21rem) y desaparece la barra inferior. Ven pasa a dos columnas.
- **Desde 1280px:** portada en tres columnas (titular y acciones, arco, selector) y panel de 24rem.

La rejilla de productos se llena sola con columnas de mínimo 17rem y separación de 1rem. Dentro de los componentes, el ritmo va en pasos de 0.5, 0.75, 1 y 1.5rem. La cabecera y la barra de categorías son fijas al desplazar. Cuando hay productos, bajo 1024px aparece una barra inferior que respeta el área segura y reserva 5.5rem al final de la página.

## Elevation & Depth

El sistema es plano. La profundidad sale del cambio de color entre bandas, de las siluetas y de las capas fijas. Las sombras son pocas y siempre tienen un motivo físico o de estado.

### Shadow Vocabulary
- **Peso del shawarma** (`filter: drop-shadow(0 18px 14px rgb(42 10 16 / 0.45))`): solo el recorte del shawarma de la portada.
- **Tarjeta al pasar** (`box-shadow: 0 6px 12px -6px rgb(42 10 16 / 0.35)`): cuerpo de una tarjeta que se puede pedir, solo en hover.
- **Brillo del asador** (`box-shadow: inset 0 -1.5rem 1.5rem -0.75rem` en brasa): ventana con la foto de los quemadores.
- **Brillo del encendido** (`box-shadow: 0 0 2.75rem 0.25rem` en brasa sobre un círculo): halo del logo en la pantalla de carga; aparece a medida que sube el color. No usar `drop-shadow`: con GPU se recorta en cuadrado.

Los diálogos se separan con un velo de tinta, sin sombra.

### Named Rules
**La regla de la sombra con motivo.** Una superficie en reposo no lleva sombra. La sombra dice que algo es comida con volumen, que hay fuego o que una tarjeta responde.

## Shapes

- **Arco apuntado:** la silueta de la marca. Recorta fotos (`#arco-apuntado`, en caja relativa `M0 1V0.26C0 0.15 0.31 0.13 0.5 0C0.69 0.13 1 0.15 1 0.26V1Z`), dibuja el doble arco de la portada (filete amarillo de 3px por fuera y relleno rojo hondo con resplandor de brasa) y remata las tarjetas con un tope de 3rem de alto.
- **Medio arco en controles:** las carnes y las categorías tienen 1.5rem arriba y 0.5rem abajo. La ventana del asador tiene el tope completamente redondo. El panel del pedido (3rem) y la foto del letrero (3rem) repiten ese gesto.
- **Greca escalonada:** franja de 24px, módulo de 72px, aplicada como máscara con el color del texto. Se gira 180 grados en el borde superior de las secciones crema.
- **Corte de alfanje:** borde superior diagonal, `clamp(1.5rem, 5vw, 4.5rem)`, en la entrada de la carta.
- **Radios:** píldora en botones, etiquetas y cantidad; 0.75rem en campos; 1rem en avisos y base de tarjetas; 1.5rem en la caja de precio y la promo; 1.75rem en la hoja (solo arriba en celular).
- **Bordes:** 2px sólidos en botones con contorno, opciones y campos. Los separadores de listas son de tinta al 15%.

## Components

Los controles son grandes, redondos y directos.

### Buttons
- **Shape:** píldora, mínimo 3.25rem de alto, borde de 2px y peso 800.
- **Principal:** amarillo con texto tinta en Lilita One a 1.25rem. Sobre crema suma borde tinta.
- **Secundario:** contorno y texto crema sobre rojo; en hover y activo se rellena de rojo hondo.
- **Sólido rojo:** la acción sobre superficies claras o amarillas ("Pedir el Triple", "Abrir el mapa", "Continuar con mis datos"). "Pedir el Triple" y "Continuar con mis datos" van en Lilita One; "Abrir el mapa" va en Nunito Sans 800. Deshabilitado queda transparente, con borde y texto tinta atenuados y sin movimiento.
- **WhatsApp:** verde con borde y texto tinta WhatsApp.
- **Hover / Focus:** sube 2px en 180ms con `cubic-bezier(0.16, 1, 0.3, 1)` y vuelve al presionar. El foco sigue la regla del foco.
- **Agregar redondo y cantidad:** el redondo rojo de 3rem lleva un signo más dibujado en SVG y extiende su área a toda la tarjeta. La cantidad usa dos círculos de 2.75rem con borde tinta; deshabilitados bajan a 35% de opacidad.

### Chips
- **Carnes:** radios con forma de medio arco. Sin elegir, borde crema al 60%; elegida, relleno crema y texto tinta.
- **Categorías:** borde y texto rojo; la visible se rellena de rojo. En celular la fila se desplaza sola hasta la categoría actual.
- **Etiqueta de producto:** píldora roja con texto crema, debajo del nombre.

### Cards / Containers
- **Tarjeta de producto:** tope en arco y cuerpo crema con base de 1rem. Nombre, etiqueta, descripción y una fila inferior con precio y acción. Sin foto. Si falta el precio, la acción es el enlace "Consultar".
- **Panel del pedido:** amarillo, fijo, con el total y el botón siempre a la vista.
- **Listas:** extras en caja crema de 1rem con separadores.

### Inputs / Fields
- **Style:** blanco, borde tinta de 2px, radio de 0.75rem, 3rem de alto y texto de 1rem.
- **Error:** borde rojo de 3px y mensaje en rojo, peso 800, sobre caja blanca.
- **Casillas y radios:** 1.25rem, borde tinta; marcados se llenan de rojo con un visto crema. La fila mide al menos 2.75rem; bloqueada baja a 45%.
- **Entrega:** dos botones de radio de 3rem; el elegido se llena de tinta.
- **Extras con costo:** desplegable con borde y flecha dibujada que gira al abrir.

### Navigation
Cabecera roja fija con el logo como imagen, enlaces en peso 800 subrayados al pasar y la píldora crema "Mi pedido" con el contador. En celular quedan el logo y la píldora. El pie es tinta, con logo y enlaces subrayados.

### Hoja, pedido y avisos
Diálogos nativos sobre crema con cabecera roja. La hoja de producto sube desde abajo en celular y se centra desde 768px (32rem); entra en 240ms. El pedido móvil ocupa toda la pantalla. El aviso es una caja tinta con borde amarillo de 2px.

### Ventana del asador
Foto real de los quemadores con tope redondo y brillo interior de brasa, detrás del trompo en la caja de precio del selector.

### Momentos de marca
- **Carga "El encendido":** el logo aparece apagado sobre tinta, el color sube de abajo hacia arriba con borde ondulado, a ritmo constante (1600ms), las rayas del trompo dan una vuelta sobre la varilla (1150ms) mientras el resto del logo queda quieto y la pantalla se desvanece (250ms). La animación empieza cuando el logo ya está en pantalla, dura unos 2,5 segundos, aparece una vez por sesión, se puede saltar y se omite con movimiento reducido.
- **Arma tu shawarma:** escena fija donde las capas de un dibujo SVG caen con el desplazamiento, con pasos y barra de progreso. Los colores del dibujo son de la ilustración, no de la paleta. Sin JavaScript, con movimiento reducido o en pantallas de menos de 600px de alto, se ve ya armado.

## Do's and Don'ts

### Do:
- **Do** mantener el rojo como color dominante y alternar bandas claras para leer y pedir.
- **Do** usar el arco apuntado, la greca escalonada y el corte de alfanje como geometría de la marca.
- **Do** usar fotografía real de Akari y el logo como imagen.
- **Do** poner los precios en Lilita One con cifras tabulares.
- **Do** dar a cada control al menos 2.75rem de alto y un foco visible de 3px.
- **Do** marcar la superficie clara para que el foco pase a tinta.
- **Do** ofrecer una versión quieta de toda animación con `prefers-reduced-motion`.

### Don't:
- **Don't** usar motivos japoneses, katanas ni kanjis: el estilo oriental es árabe.
- **Don't** usar la brasa fuera del fuego y los brillos, ni el verde fuera del botón de WhatsApp.
- **Don't** usar Rakkas fuera de los nombres de capítulo.
- **Don't** redibujar el logo con texto.
- **Don't** usar fotos de stock.
