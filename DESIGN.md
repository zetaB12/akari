---
name: Akari
colors:
  amarillo: "#fbcb21"
  naranja: "#e9430b"
  rojo: "#a80f1f"
  tinta: "#5a1008"
  crema: "#fff1d5"
  blanco: "#fffbf2"
  sol: "#fde9a2"
  wsp: "#25d366"
typography:
  titular: "Lilita One"
  texto: "Nunito Sans"
---

# Design System: Akari

## Overview

**Dirección: Street Food moderno.** Cálido, cercano y comercial, a partir del logo. Reemplaza el concepto y la paleta de `brief/PROMPT-AKARI.md`. Los valores vigentes están en `src/styles/global.css`.

## Colors

- **Amarillo:** botones principales, promos, sellos y franja final.
- **Rojo:** el único rojo. Cabecera, pie, secciones, botones, precios y títulos. No añadir otros tonos de rojo.
- **Naranja (token `brasa`):** fondos y detalles gráficos. No se usa en texto pequeño.
- **Crema:** fondo de lectura. **Blanco cálido:** tarjetas.
- **Sol (`#fde9a2`):** amarillo suave, solo para el fondo de "Ven por el tuyo", entre ondas crema. Mantiene el texto en tinta.
- **Tinta (marrón):** texto, contraste, contorno del titular y botón presionado.
- **Verde WhatsApp:** solo el botón que envía el pedido armado.
- La portada usa un marrón casi negro (`#180508`) detrás del video.

## Typography

Lilita One para títulos, precios y botones principales. Nunito Sans para el resto.

Jerarquía (los tamaños están en `global.css`):

| Nivel | Token | Tamaño | Color |
|---|---|---|---|
| Titular de portada | propio | el mayor | crema y amarillo |
| Sección (h2) | `text-h2` | 36–64px, interlineado 1.1 | rojo |
| Categoría | `text-categoria` | 28–34px | rojo |
| Precio de tarjeta | `text-precio` | 26px | rojo |
| Producto y razones | `text-producto` | 22px | tinta en la carta |
| Datos y subtítulos de formulario | `text-dato` | 20px | según fondo |
| Cuerpo | `text-cuerpo` | 16–20px | tinta |
| Descripción de tarjeta y panel | `text-base` | 16px | tinta |
| Notas y créditos | `text-sm` | 14px, nada más chico | tinta |

En la tarjeta, el nombre va en tinta y el precio en rojo para que no compitan.

## Layout

Orden: cabecera, portada, carta, "¿Por qué elegir Akari?" (rojo), "Más que un shawarma" (crema), "Ven por el tuyo" (sol, con ondas arriba y abajo), "¡Pide el tuyo ahora!" (amarillo, con la moto de reparto) y pie. Desde 1024px la carta muestra el panel "Tu pedido" fijo; en pantallas chicas hay barra inferior y pedido a pantalla completa.

## Shapes and components

- Separador curvo con filete amarillo (`Onda.astro`).
- Destellos de tres trazos junto a algunos títulos (`Destellos.astro`).
- Iconos de línea propios (`Icono.astro`), con un solo grosor de trazo. La moto de "Delivery o recojo" es de línea; la `moto-reparto.svg` grande es lisa, sin emblema ni logo en la caja.
- Logo del pie (`logo-pie.webp`): tronco amarillo crema con barras y contorno marrón, igual que `logo.svg`.
- Botón circular de volver arriba (`VolverArriba.astro`): amarillo, con el mismo borde y canto sólido de los botones; abajo a la derecha, aparece al bajar unos 700 px. En celular, con productos en el pedido, sube sobre la barra del pedido.
- Botones en píldora con borde de 2px y canto sólido sin difuminado (4px; 3px en los chicos): suben al pasar el cursor y se hunden al presionar. La imagen `referencias/botones_akari.png` es una guía, no se copia al pie de la letra.
  - `boton-amarillo`: acción principal (ver la carta, mi pedido, barra de pedir).
  - `boton-rojo`: agregar, y la acción principal sobre fondo amarillo.
  - `boton-crema`: acciones complementarias.
  - `boton-wsp`: solo enviar el pedido armado.
  - Apagado: sin canto ni movimiento, pero legible.
  - El carrito va solo en "Agregar" y "Mi pedido". Sin destellos en cada botón.
  - "Agregar" de la tarjeta se hunde con márgenes: `translate` o `position` romperían el toque en toda la tarjeta.
- Tarjetas con radio de 1.25rem y sombra corta.
- Sellos amarillos algo ladeados para las etiquetas de producto.

## Motion

Titular que sube al entrar, aparición de secciones con `animation-timeline`, tarjeta que se eleva y contador que brinca. Todo respeta `prefers-reduced-motion` o es una transición mínima.

Pedido:

- La hoja de producto sube desde abajo con fondo desenfocado (`<dialog>` nativo, en la capa superior del navegador).
- Al agregar, el producto vuela de la hoja al botón "Mi pedido" (`src/cart/vuelo.ts`, Web Animations API) y la barra inferior entra con rebote.

Firma de NEAL.PE (script externo): al cargar, su logo cae desde arriba hacia la etiqueta inferior izquierda, rebota y la despliega. Espera a que termine la carga de Akari y se ve una vez por visita.

## Do's and Don'ts

- Usar solo datos confirmados; lo que va entre [CORCHETES] no se muestra.
- Las fotos de internet son referenciales: se avisa en la carta. Un shawarma sin foto muestra el dibujo.
- No usar pixel art, efectos de cómic exagerados ni sombras pesadas.
- No redibujar el logo con texto.
- No agregar el enlace "Saltar al contenido": el usuario lo rechazó.
- No poner emblemas ni el logo dentro del dibujo de la moto.
- Abajo a la izquierda va la firma de NEAL.PE (etiqueta y botón de WhatsApp, de 52 px de alto); lo flotante propio de Akari va a la derecha.
