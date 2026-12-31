import { rename, rmdir } from 'node:fs/promises';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  vite: { plugins: [tailwindcss()] },
  integrations: [
    {
      // Cloudflare busca `en/404.html`, pero Astro genera `en/404/index.html`.
      name: 'english-404',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          await rename(new URL('en/404/index.html', dir), new URL('en/404.html', dir));
          await rmdir(new URL('en/404/', dir));
        },
      },
    },
  ],
  // Agrega aquí la URL final cuando publiques el sitio:
  // site: 'https://tu-dominio.com',
  // Astro descarga la fuente al compilar y la sirve desde el propio sitio.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Plus Jakarta Sans',
      cssVariable: '--astro-font-display',
      weights: ['200 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--astro-font-body',
      weights: ['100 900'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--astro-font-mono',
      weights: ['100 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['monospace'],
    },
  ],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
      // El código sigue el color-scheme de la página.
      defaultColor: 'light-dark()',
    },
  },
});
