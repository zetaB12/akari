// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Dirección pública, para Open Graph y la URL canónica.
  site: process.env.SITE_URL || undefined,

  integrations: [react()],

  vite: {
    plugins: [tailwindcss()]
  }
});