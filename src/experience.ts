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
  'Firebase Auth': 'server',
  'Firebase Hosting': 'server',
  Firestore: 'server',
  'Cloud Functions': 'server',
  Storage: 'server',
  Cloudflare: 'server',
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
    start: '2020-09',
    type: 'partTime',
    location: 'San José, Costa Rica',
    remote: true,
    summary: {
      es: 'Diseño y desarrollo desde cero de una plataforma serverless para la administración integral de condominios, evolucionando el producto en producción con React, TypeScript y Firebase.',
      en: 'Design and development from scratch of a serverless platform for end-to-end condominium management, evolving the product in production with React, TypeScript and Firebase.',
    },
    skills: ['React', 'TypeScript', 'Tailwind', 'Node.js', 'Firebase', 'JavaScript'],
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
