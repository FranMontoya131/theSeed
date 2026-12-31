/** El español vive en la raíz (`/proyectos/…`) y el inglés bajo `/en/` (`/en/proyectos/…`). */
export const LANGS = ['es', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'es';

const es = {
  langName: 'Español',
  locale: 'es_SV',
  jobTitle: 'Desarrollador frontend',
  siteDescription:
    'Desarrollador frontend en El Salvador. Trabajo en desarrollo web desde 2018, hoy con React y TypeScript. Conoce mis proyectos, mi experiencia y mi CV.',
  cvDescription:
    'CV de Francisco Javier Montoya Díaz, desarrollador frontend en El Salvador: experiencia laboral, proyectos, educación y aptitudes en React, TypeScript y Firebase.',
  skip: 'Saltar al contenido',
  mainNav: 'Principal',
  blog: 'Blog',
  projects: 'Proyectos',
  darkTheme: 'Tema oscuro',
  changeTheme: 'Cambiar tema',
  newTab: 'se abre en una pestaña nueva',
  hello: ['¡Hola', '!'],
  iAm: 'Soy',
  /** `\u2060` evita que las rayas queden sueltas al final o al inicio de una línea. */
  tagline:
    'Construyo soluciones web —\u2060desde proyectos simples hasta sistemas robustos\u2060— con JavaScript',
  photoOf: 'Foto de',
  seeProjects: 'Ver proyectos',
  latestPosts: 'Últimas entradas',
  allPosts: 'Ver todo el blog',
  blogDescription: 'Notas, ideas y aprendizajes.',
  aboutMe: 'Sobre mí',
  contact: 'Contacto',
  contactTitle: '¿Tienes una idea? Hablemos',
  contactText:
    'Cuéntame qué quieres construir, sea un proyecto simple o un sistema robusto. También me encanta conectar con otras personas que crean productos web.',
  contactMe: 'Contáctame',
  connectOn: 'Conectar en',
  viewCv: 'Ver CV',
  email: 'Correo',
  phone: 'Teléfono',
  print: 'Imprimir o guardar PDF',
  options: 'Opciones',
  actions: 'Acciones',
  social: 'Social',
  viewInThisLanguage: 'Ver en español',
  goToSite: 'Ir al sitio web',
  palette: 'Paleta de comandos',
  paletteHint: ['Presiona', 'para abrir la paleta de comandos'],
  searchCommand: 'Buscar un comando…',
  noResults: 'Sin resultados.',
  navigate: 'navegar',
  select: 'elegir',
  close: 'cerrar',
  aboutMeIntro:
    'Salvadoreño de nacimiento y programador por vocación. Me encanta aprender cosas nuevas para construir soluciones prácticas, disfruto tanto resolver un problema simple como levantar una arquitectura robusta. Aprovecho la IA todos los días, pero aprendí a programar antes de que existiera y no pienso soltar el código.',
  experience: 'Experiencia laboral',
  experienceShort: 'Experiencia',
  experienceSummary:
    'Trabajo en desarrollo web desde 2018. Empecé con PHP y Laravel, luego trabajé con sitios serverless utilizando Angular y Firebase. Actualmente trabajo con React y TypeScript.',
  present: 'actualidad',
  fullTime: 'Jornada completa',
  partTime: 'Jornada parcial',
  remote: 'En remoto',
  education: 'Educación',
  skills: 'Aptitudes',
  technologies: 'Tecnologías',
  agile: 'Desarrollo ágil',
  empty: 'Todavía no hay nada por aquí.',
  code: 'Código',
  demo: 'Demo',
  status: { idea: 'idea', 'en progreso': 'en progreso', terminado: 'terminado' },
  untranslated: 'Este contenido todavía no está traducido; se muestra en inglés.',
  notFound: 'Página no encontrada',
  notFoundText: 'Esta página no existe o cambió de dirección.',
  backHome: 'Volver al inicio',
};

/** `typeof es` obliga a que cada texto exista también en inglés. */
const en: typeof es = {
  langName: 'English',
  locale: 'en_US',
  jobTitle: 'Frontend developer',
  siteDescription:
    'Frontend developer based in El Salvador. Working in web development since 2018, currently with React and TypeScript. See my projects, experience and CV.',
  cvDescription:
    'CV of Francisco Javier Montoya Díaz, frontend developer based in El Salvador: work experience, projects, education and skills in React, TypeScript and Firebase.',
  skip: 'Skip to content',
  mainNav: 'Main',
  blog: 'Blog',
  projects: 'Projects',
  darkTheme: 'Dark theme',
  changeTheme: 'Change theme',
  newTab: 'opens in a new tab',
  hello: ['Hello', '!'],
  iAm: "I'm",
  tagline:
    'I build web solutions —\u2060from simple projects to robust systems\u2060— with JavaScript',
  photoOf: 'Photo of',
  seeProjects: 'View projects',
  latestPosts: 'Latest posts',
  allPosts: 'View all posts',
  blogDescription: 'Notes, ideas and lessons learned.',
  aboutMe: 'About me',
  contact: 'Contact',
  contactTitle: "Got an idea? Let's talk",
  contactText:
    'Tell me what you want to build, whether it is a simple project or a robust system. I also love connecting with other people who create web products.',
  contactMe: 'Contact me',
  connectOn: 'Connect on',
  viewCv: 'View CV',
  email: 'Email',
  phone: 'Phone',
  print: 'Print or save PDF',
  options: 'Options',
  actions: 'Actions',
  social: 'Social',
  viewInThisLanguage: 'View in English',
  goToSite: 'Go to website',
  palette: 'Command palette',
  paletteHint: ['Press', 'to open the command palette'],
  searchCommand: 'Search for a command…',
  noResults: 'No results.',
  navigate: 'navigate',
  select: 'select',
  close: 'close',
  aboutMeIntro:
    'Salvadoran by birth and programmer by vocation. I love learning new things to build practical solutions, and I enjoy solving a simple problem as much as building a robust architecture. I use AI every day, but I learned to code before it existed and I have no plans to let go of the code.',
  experience: 'Work experience',
  experienceShort: 'Experience',
  experienceSummary:
    'I have worked in web development since 2018. I started with PHP and Laravel, then worked on serverless websites using Angular and Firebase. I currently work with React and TypeScript.',
  present: 'present',
  fullTime: 'Full-time',
  partTime: 'Part-time',
  remote: 'Remote',
  education: 'Education',
  skills: 'Skills',
  technologies: 'Technologies',
  agile: 'Agile development',
  empty: 'Nothing here yet.',
  code: 'Code',
  demo: 'Demo',
  status: { idea: 'idea', 'en progreso': 'in progress', terminado: 'finished' },
  untranslated: 'This content has not been translated yet, so it is shown in Spanish.',
  notFound: 'Page not found',
  notFoundText: 'This page does not exist or has moved.',
  backHome: 'Back to home',
};

const ui = { es, en };

/** Idioma y textos de la página actual, según su URL. */
export function useI18n({ pathname }: URL) {
  const lang: Lang = /^\/en(\/|$)/.test(pathname) ? 'en' : 'es';
  return { lang, t: ui[lang] };
}

export const textsFor = (lang: Lang) => ui[lang];

/** `path` es la ruta en español, por ejemplo `/#proyectos`. */
export const localePath = (lang: Lang, path: string) =>
  lang === DEFAULT_LANG ? path : `/${lang}${path}`;

/** La misma página en otro idioma. */
export function translatePath(pathname: string, lang: Lang) {
  const path = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  return localePath(lang, path.startsWith('/404') ? '/' : path);
}

/** Rutas de una página que existe una vez por idioma. */
export const langPaths = () =>
  LANGS.map((lang) => ({ params: { lang: lang === DEFAULT_LANG ? undefined : lang } }));
