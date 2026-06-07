// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // Cambia esto por tu dominio final cuando lo subas
  // (p. ej. https://para-viky.pages.dev en Cloudflare).
  site: 'https://para-viky.pages.dev',

  // React se activa para las "islas" interactivas (.jsx).
  // Las secciones estaticas en .astro NO mandan JS al navegador.
  integrations: [react()],
});
