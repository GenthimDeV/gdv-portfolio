// @ts-check
import { copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

// Cloudflare Pages sirve el 404.html más cercano a la dirección pedida, pero Astro
// deja el inglés en en/404/index.html: se copia a su sitio al terminar.
const english404 = {
  name: 'english-404',
  hooks: {
    'astro:build:done': (/** @type {{ dir: URL }} */ { dir }) =>
      copyFileSync(fileURLToPath(new URL('en/404/index.html', dir)), fileURLToPath(new URL('en/404.html', dir))),
  },
};

export default defineConfig({
  site: 'https://gdv-portfolio.pages.dev',
  integrations: [english404],
  build: { inlineStylesheets: 'always' },
  // Hay clientes con teléfonos que no se actualizan desde 2020: el CSS se traduce para ellos.
  vite: { build: { cssTarget: ['chrome83', 'safari13.1'] } },
});
