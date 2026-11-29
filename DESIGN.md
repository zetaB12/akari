---
name: Akari
colors:
  amarillo: "#fbcb21"
  naranja: "#e9430b"
  rojo: "#a80f1f"
  tinta: "#5a1008"
  crema: "#fff1d5"
  blanco: "#fffbf2"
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
- **Tinta (marrón):** texto, contraste, contorno del titular y botón presionado.
- **Verde WhatsApp:** solo el botón que envía el pedido armado.
- La portada usa un marrón casi negro (`#180508`) detrás del video.

## Typography

Lilita One para títulos, precios y botones principales. Nunito Sans para el resto.

## Layout

Orden: cabecera, portada, carta, "¿Por qué elegir Akari?", "Más que un shawarma", ubicación, llamada a pedir y pie. Desde 1024px la carta muestra el panel "Tu pedido" fijo; en pantallas chicas hay barra inferior y pedido a pantalla completa.

## Shapes and components

- Separador curvo con filete amarillo (`Onda.astro`).
- Destellos de tres trazos junto a algunos títulos (`Destellos.astro`).
- Iconos de línea propios (`Icono.astro`).
- Botones en píldora; tarjetas con radio de 1.25rem y sombra corta.
- Sellos amarillos algo ladeados para las etiquetas de producto.

## Motion

Titular que sube al entrar, aparición de secciones con `animation-timeline`, tarjeta que se eleva y contador que brinca. Todo respeta `prefers-reduced-motion` o es una transición mínima.

## Do's and Don'ts

- Usar solo datos confirmados; lo que va entre [CORCHETES] no se muestra.
- Las fotos de internet son referenciales: se avisa en la carta y se muestran sus créditos. Un shawarma sin foto muestra el dibujo.
- No usar pixel art, efectos de cómic exagerados ni sombras pesadas.
- No redibujar el logo con texto.
