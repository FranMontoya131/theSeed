import type { Lang } from '@/i18n';

type Localized = Record<Lang, string>;

/** Tipo de cada aptitud; define el color de su etiqueta. */
export const SKILLS = {
  HTML5: 'language',
  JavaScript: 'language',
  TypeScript: 'language',
  PHP: 'language',
  Angular: 'interface',
  React: 'interface',
  Tailwind: 'interface',
  Firebase: 'server',
  Laravel: 'server',
  'Node.js': 'server',
  'Desarrollo ágil': 'method',
} as const;

/** Un trabajo o un estudio. */
export interface Milestone {
  title: Localized;
  organization: string;
  /** Mes en formato `AAAA-MM`. */
  start: string;
  /** Sin valor si sigue en curso. */
  end?: string;
  type?: 'fullTime' | 'partTime';
  location?: string;
  remote?: boolean;
  summary: Localized;
  skills: (keyof typeof SKILLS)[];
}

/** Del trabajo más reciente al más antiguo. */
export const EXPERIENCE: Milestone[] = [
  {
    title: { es: 'Frontend Developer', en: 'Frontend Developer' },
    organization: 'Doral Overseas',
    start: '2021-11',
    type: 'partTime',
    location: 'San José, Costa Rica',
    remote: true,
    summary: {
      es: 'Desarrollo de un sitio web serverless con React y Firebase.',
      en: 'Development of a serverless website with React and Firebase.',
    },
    skills: ['React', 'TypeScript', 'Tailwind', 'Node.js', 'Firebase', 'JavaScript'],
  },
  {
    title: { es: 'Frontend Developer', en: 'Frontend Developer' },
    organization: 'Vínculos Estratégicos',
    start: '2020-09',
    end: '2021-10',
    type: 'fullTime',
    location: 'El Salvador',
    summary: {
      es: 'Desarrollo de un sitio web serverless con Angular 9 y Firebase.',
      en: 'Development of a serverless website with Angular 9 and Firebase.',
    },
    skills: ['Angular', 'Firebase', 'Node.js'],
  },
  {
    title: { es: 'Analista Programador', en: 'Programmer Analyst' },
    organization: 'i-Strategies',
    start: '2019-05',
    end: '2020-08',
    type: 'fullTime',
    location: 'El Salvador',
    summary: {
      es: 'Desarrollo de aplicaciones web con React y manejo de Firebase: Authentication, Storage, Firestore, Cloud Functions y Hosting.',
      en: 'Development of web applications with React, using Firebase Authentication, Storage, Firestore, Cloud Functions and Hosting.',
    },
    skills: ['React', 'Firebase', 'JavaScript', 'HTML5'],
  },
  {
    title: { es: 'Programador de PHP', en: 'PHP Developer' },
    organization: 'Grupo Invictus',
    start: '2018-11',
    end: '2019-01',
    location: 'San Salvador, El Salvador',
    summary: {
      es: 'Desarrollo de aplicaciones web con Laravel.',
      en: 'Development of web applications with Laravel.',
    },
    skills: ['PHP', 'Laravel'],
  },
];

/** Del estudio más reciente al más antiguo. */
export const EDUCATION: Milestone[] = [
  {
    title: {
      es: 'Técnico en Ingeniería de Sistemas Informáticos',
      en: 'Technical Degree in Computer Systems Engineering',
    },
    organization: 'ITCA FEPADE',
    start: '2017-02',
    end: '2018-11',
    summary: {
      es: 'Programación informática, aplicaciones específicas.',
      en: 'Computer programming, specific applications.',
    },
    skills: ['Desarrollo ágil', 'JavaScript'],
  },
];

/** Mes en que empezó el primer trabajo. */
export const CAREER_START = EXPERIENCE.map(({ start }) => start).sort()[0];
