import type { Lang } from '@/i18n';

type Localized = Record<Lang, string>;

/** Tipo de cada tecnología; define el color de su etiqueta. */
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
} as const;

export interface Job {
  role: Localized;
  company: string;
  /** Mes en formato `AAAA-MM`. */
  start: string;
  /** Sin valor si es el trabajo actual. */
  end?: string;
  type?: 'fullTime' | 'partTime';
  location: string;
  remote?: boolean;
  summary: Localized;
  skills: (keyof typeof SKILLS)[];
}

/** Del trabajo más reciente al más antiguo. */
export const EXPERIENCE: Job[] = [
  {
    role: { es: 'Frontend Developer', en: 'Frontend Developer' },
    company: 'Doral Overseas',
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
    role: { es: 'Frontend Developer', en: 'Frontend Developer' },
    company: 'Vínculos Estratégicos',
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
    role: { es: 'Analista Programador', en: 'Programmer Analyst' },
    company: 'i-Strategies',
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
    role: { es: 'Programador de PHP', en: 'PHP Developer' },
    company: 'Grupo Invictus',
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

/** Mes en que empezó el primer trabajo. */
export const CAREER_START = EXPERIENCE.map(({ start }) => start).sort()[0];
