/** El español vive en la raíz (`/blog/`) y el inglés bajo `/en/` (`/en/blog/`). */
export const LANGS = ['es', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'es';

const es = {
  langName: 'Español',
  locale: 'es_SV',
  siteDescription: 'Un blog personal y un lugar donde crecen mis proyectos.',
  skip: 'Saltar al contenido',
  mainNav: 'Principal',
  home: 'Inicio',
  blog: 'Blog',
  projects: 'Proyectos',
  darkTheme: 'Tema oscuro',
  changeTheme: 'Cambiar tema',
  newTab: 'se abre en una pestaña nueva',
  hello: ['¡Hola', '!'],
  iAm: 'Soy',
  tagline: 'Construyo productos web, y aquí cuento cómo.',
  photoOf: 'Foto de',
  seeProjects: 'Ver proyectos',
  readBlog: 'Leer el blog',
  featuredProjects: 'Proyectos destacados',
  allProjects: 'Ver todos los proyectos',
  latestPosts: 'Últimas entradas',
  allPosts: 'Ver todo el blog',
  about: 'Sobre este sitio',
  bio: 'Documento mis proyectos: qué problema resuelven, cómo los construí y qué aprendí, incluidos los errores.',
  blogDescription: 'Notas, ideas y aprendizajes.',
  aboutMe: 'Sobre mí',
  aboutMeDescription: 'Quién soy y resumen de mi experiencia laboral y educación.',
  /** Los años de experiencia van entre las dos partes. */
  aboutMeIntro: [
    'Me dedico al desarrollo frontend, me encanta JavaScript y tengo',
    'años de experiencia. En este blog comparto notas, ideas y lo que aprendo al construir productos web.',
  ],
  experience: 'Experiencia laboral',
  experienceSummary:
    'Trabajo en desarrollo web desde 2018. Empecé con PHP y Laravel, luego trabajé con sitios serverless utilizando Angular y Firebase. Actualmente trabajo con React y TypeScript.',
  present: 'actualidad',
  fullTime: 'Jornada completa',
  partTime: 'Jornada parcial',
  remote: 'En remoto',
  education: 'Educación',
  skills: 'Aptitudes',
  agile: 'Desarrollo ágil',
  projectsDescription: 'Proyectos personales en los que trabajo.',
  empty: 'Todavía no hay nada por aquí.',
  code: 'Código',
  demo: 'Demo',
  status: { idea: 'idea', 'en progreso': 'en progreso', terminado: 'terminado' },
  untranslated: 'Este contenido todavía no está traducido; se muestra en inglés.',
  notFound: 'Página no encontrada',
  notFoundText: 'Aquí no ha crecido nada todavía.',
  backHome: 'Volver al inicio',
};

/** `typeof es` obliga a que cada texto exista también en inglés. */
const en: typeof es = {
  langName: 'English',
  locale: 'en_US',
  siteDescription: 'A personal blog and a place where my projects grow.',
  skip: 'Skip to content',
  mainNav: 'Main',
  home: 'Home',
  blog: 'Blog',
  projects: 'Projects',
  darkTheme: 'Dark theme',
  changeTheme: 'Change theme',
  newTab: 'opens in a new tab',
  hello: ['Hello', '!'],
  iAm: "I'm",
  tagline: 'I build web products, and here I share how.',
  photoOf: 'Photo of',
  seeProjects: 'View projects',
  readBlog: 'Read the blog',
  featuredProjects: 'Featured projects',
  allProjects: 'View all projects',
  latestPosts: 'Latest posts',
  allPosts: 'View all posts',
  about: 'About this site',
  bio: 'I document my projects: the problem they solve, how I built them and what I learned, mistakes included.',
  blogDescription: 'Notes, ideas and lessons learned.',
  aboutMe: 'About me',
  aboutMeDescription: 'Who I am and a summary of my work experience and education.',
  aboutMeIntro: [
    'I work in frontend development, I love JavaScript and I have',
    'years of experience. On this blog I share notes, ideas and what I learn while building web products.',
  ],
  experience: 'Work experience',
  experienceSummary:
    'I have worked in web development since 2018. I started with PHP and Laravel, then worked on serverless websites using Angular and Firebase. I currently work with React and TypeScript.',
  present: 'present',
  fullTime: 'Full-time',
  partTime: 'Part-time',
  remote: 'Remote',
  education: 'Education',
  skills: 'Skills',
  agile: 'Agile development',
  projectsDescription: 'Personal projects I am working on.',
  empty: 'Nothing here yet.',
  code: 'Code',
  demo: 'Demo',
  status: { idea: 'idea', 'en progreso': 'in progress', terminado: 'finished' },
  untranslated: 'This content has not been translated yet, so it is shown in Spanish.',
  notFound: 'Page not found',
  notFoundText: 'Nothing has grown here yet.',
  backHome: 'Back to home',
};

const ui = { es, en };

/** Idioma y textos de la página actual, según su URL. */
export function useI18n({ pathname }: URL) {
  const lang: Lang = /^\/en(\/|$)/.test(pathname) ? 'en' : 'es';
  return { lang, t: ui[lang] };
}

export const textsFor = (lang: Lang) => ui[lang];

/** `path` es la ruta en español, por ejemplo `/blog/`. */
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
