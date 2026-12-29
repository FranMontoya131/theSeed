import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  // Agrega aquí la URL final cuando publiques el sitio:
  // site: 'https://tu-dominio.com',
  // Astro descarga la fuente al compilar y la sirve desde el propio sitio.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Roboto',
      cssVariable: '--font-roboto',
      weights: ['100 900'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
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
