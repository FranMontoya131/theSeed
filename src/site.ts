export const SITE = {
  name: 'Semillero',
  description: 'Un blog personal y un lugar donde crecen mis proyectos.',
  lang: 'es',
} as const;

export const NAV = [
  { href: '/', label: 'Inicio' },
  { href: '/blog/', label: 'Blog' },
  { href: '/proyectos/', label: 'Proyectos' },
] as const;
