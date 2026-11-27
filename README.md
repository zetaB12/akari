# Akari: landing con carta y pedido por WhatsApp

Astro, React, TypeScript, Tailwind CSS v4 y GSAP.

## Comandos

```sh
pnpm install
pnpm dev        # servidor local en http://localhost:4321
pnpm test       # pruebas del carrito y del mensaje
pnpm exec tsc --noEmit
pnpm build      # genera dist/
pnpm preview    # sirve dist/
```

Requiere Node 22.23.4 o superior.

## Qué editar

- Textos, precios, sabores, horario y dirección: `src/content.ts`.
- Promo Dúo Mixto: `promo.activa` en `src/content.ts`. Solo se muestra y enlaza a WhatsApp; no entra en el carrito.
- Fotos: `src/assets/`. Imagen para compartir: `public/og.jpg`.
- Colores y tipografías: `src/styles/global.css`.

## Publicar

Define la variable de entorno `SITE_URL` con la dirección pública (por ejemplo, `https://tu-dominio`). Sin ella, la web funciona, pero la vista previa al compartir y la URL canónica quedan incompletas.

### Vercel

1. Sube el repositorio a GitHub.
2. En Vercel: **Add New → Project** e importa el repositorio. Detecta Astro.
3. Comando de compilación `pnpm build`, carpeta de salida `dist`.
4. En **Settings → Environment Variables**, añade `SITE_URL`.
5. En **Settings → General**, elige Node 22 o superior. Pulsa **Deploy**.

### Netlify

1. Sube el repositorio a GitHub.
2. En Netlify: **Add new site → Import an existing project**.
3. Comando de compilación `pnpm build`, carpeta de publicación `dist`.
4. En las variables de entorno, añade `SITE_URL` y `NODE_VERSION=22`.
5. Pulsa **Deploy**.

## Carpetas que no se publican

`brief/` (instrucciones del proyecto) y `referencias/` (bocetos y carta impresa).
`public/` se publica completa, incluidas las fotos originales de `public/images/`.
