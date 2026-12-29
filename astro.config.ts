import { defineConfig } from 'astro/config';

export default defineConfig({
  // Agrega aquí la URL final cuando publiques el sitio:
  // site: 'https://tu-dominio.com',
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
      // El código sigue el color-scheme de la página.
      defaultColor: 'light-dark()',
    },
  },
});
