// Los textos traducibles están en src/i18n.ts.
export const SITE = {
  name: 'Javier Montoya',
  /**
   * URL pública, por ejemplo `https://tu-dominio.com`. Mientras esté vacía no se generan
   * las URLs canónicas, el sitemap, los datos estructurados ni la imagen para compartir.
   */
  url: 'https://jmontoya.app',
} as const;

export const AUTHOR = {
  name: 'Javi',
  /** Para documentos formales, como el CV. */
  fullName: 'Francisco Javier Montoya Díaz',
  email: 'javiermontoya131@gmail.com',
  phone: '+503 7296-8727',
  location: 'El Salvador',
} as const;

/** Con `false`, el CV deja de mostrar la etiqueta "Open to Work". */
export const OPEN_TO_WORK: boolean = true;

/** `icon` es el trazo de un SVG de 16x16 (Bootstrap Icons, licencia MIT). */
export const SOCIAL = [
  {
    label: 'GitHub',
    href: 'https://github.com/FranMontoya131',
    icon: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/franciscomontoya131',
    icon: 'M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z',
  },
] as const;

/** Con `false`, el blog desaparece del menú y de la portada, y sus páginas no se generan. */
export const BLOG_ENABLED: boolean = false;

/**
 * Secciones del menú: `id` es su ancla en la portada, `label`, la clave del texto en `src/i18n.ts`,
 * e `icon`, el trazo de un SVG de 24x24.
 */
export const NAV = (
  [
    {
      id: 'proyectos',
      label: 'projects',
      icon: 'M3 7a2 2 0 0 1 2-2h4l2.5 3H19a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z',
    },
    { id: 'blog', label: 'blog', icon: 'M6 3h12v18H6ZM9.5 8h5M9.5 12h5M9.5 16h3' },
    {
      id: 'experiencia',
      label: 'experienceShort',
      icon: 'M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18M12 11.5v2',
    },
    {
      id: 'contacto',
      label: 'contact',
      icon: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3.5 7.5l8.5 6 8.5-6',
    },
  ] as const
).filter(({ id }) => id !== 'blog' || BLOG_ENABLED);
