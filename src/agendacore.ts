import type { Lang } from '@/i18n';

type Tone = 'interface' | 'server' | 'language';

/** Textos de la página del proyecto (src/components/AgendaCore.astro). El nombre es provisional. */
const es = {
  name: 'AgendaCore',
  nameNote: 'nombre provisional',
  status: 'En desarrollo · SaaS modular',
  category: 'SaaS B2B · Gestión logística y reservas',
  tagline:
    'Un solo motor de gestión, citas inteligentes y finanzas adaptado a cualquier negocio basado en reservas.',
  seeModules: 'Ver módulos',
  earlyAccess: 'Quiero acceso anticipado',
  notice:
    'Este proyecto está en construcción, en etapa de arquitectura y MVP. Aquí muestro cómo lo estoy diseñando; todavía no es un producto terminado.',
  mockup: {
    label:
      'Simulación: un cliente pide por WhatsApp mover su clase del miércoles al jueves y el calendario se actualiza.',
    caption: 'Simulación ilustrativa',
    calendar: 'Agenda',
    days: ['Mié', 'Jue'],
    lesson: 'Clase de manejo',
    freed: 'Liberado',
    busy: 'Reservado',
    chat: [
      {
        from: 'client',
        text: 'Hola, mañana no podré ir a mi clase de manejo de las 4pm, ¿la podemos mover al jueves?',
      },
      {
        from: 'bot',
        text: '¡Claro! El jueves hay espacio a las 10:00 y a las 16:00. ¿Cuál prefieres?',
      },
      { from: 'client', text: 'A las 16:00' },
      { from: 'bot', text: 'Listo, tu clase quedó para el jueves a las 16:00.' },
    ],
  },
  problemTitle: 'El problema',
  problem:
    'Los negocios de servicios locales (escuelas de manejo, barberías, gimnasios) suelen operar con agendas de papel, hojas de cálculo aisladas y decenas de mensajes diarios por WhatsApp para mover citas o cobrar cuotas. Eso genera huecos en la agenda, errores de cobro y pérdida de tiempo administrativo.',
  solutionTitle: 'La solución',
  solution:
    'Una plataforma modular construida sobre un núcleo común de agendamiento y finanzas. Cada negocio activa únicamente los módulos que necesita, mientras un asistente de WhatsApp con IA atiende cancelaciones y reagendamientos 24/7 sin intervención humana.',
  audienceTitle: 'Pensado para',
  audience: [
    'Escuelas de manejo',
    'Gimnasios y estudios de entrenamiento',
    'Barberías y salones de estética',
    'Academias, clínicas y servicios por cita',
  ],
  businessModel: 'Suscripción modular según el rubro y el tamaño del negocio.',
  modulesTitle: 'Un núcleo, cuatro módulos',
  modulesIntro:
    'Todos los negocios comparten el mismo núcleo; cada rubro lo adapta con su propio vocabulario y sus flujos.',
  flagship: 'Módulo principal',
  modules: [
    {
      id: 'appointments',
      flagship: true,
      name: 'Motor de Citas y Disponibilidad',
      summary:
        'El corazón del sistema. Gestiona horarios, recursos (instructores, barberos, vehículos, salas), reglas de cancelación y disponibilidad en tiempo real.',
      capabilities: [
        'Calendario multi-recurso y multi-sucursal',
        'Prevención automática de traslapes y dobles reservas',
        'Políticas configurables de antelación para cancelar o mover citas',
      ],
    },
    {
      id: 'whatsapp',
      flagship: true,
      name: 'Asistente de WhatsApp con IA',
      summary:
        'Canal conversacional natural conectado directamente al motor de citas para reducir la carga operativa.',
      capabilities: [
        'Cancelación y reagendamiento autónomo en lenguaje natural',
        'Consulta de horarios disponibles en tiempo real',
        'Recordatorios automáticos previos a la cita para reducir inasistencias',
      ],
    },
    {
      id: 'finance',
      flagship: false,
      name: 'Módulo Contable y Control de Cuotas',
      summary: 'Visibilidad financiera clara sin necesidad de software contable complejo.',
      capabilities: [
        'Registro de ingresos, paquetes prepagados y mensualidades',
        'Control de cuotas pendientes, abonos y alertas de morosidad',
        'Reportes claros de ganancias por periodo, servicio o sucursal',
      ],
    },
    {
      id: 'crm',
      flagship: false,
      name: 'Gestión de Clientes y Expedientes',
      summary: 'Historial completo de cada alumno o cliente en un solo lugar.',
      capabilities: [
        'Seguimiento de progreso, sesiones tomadas y saldo pendiente',
        'Historial de interacciones y citas pasadas',
      ],
    },
  ],
  industriesTitle: 'El mismo sistema, adaptado a cada rubro',
  industriesIntro: 'Elige un rubro para ver cómo cambian las etiquetas y los flujos.',
  entitiesLabel: 'Lo que administra',
  flowLabel: 'Cómo se adapta',
  industries: [
    {
      id: 'manejo',
      name: 'Escuelas de Manejo',
      entities: ['Alumnos', 'Instructores', 'Vehículos'],
      flow: 'Control de horas prácticas y teóricas completadas, asignación de vehículo e instructor, seguimiento de cuotas del curso y reagendamiento de clases por WhatsApp.',
    },
    {
      id: 'barberias',
      name: 'Barberías y Estética',
      entities: ['Clientes', 'Barberos y estilistas', 'Servicios'],
      flow: 'Reservas rápidas por profesional, duración variable por servicio, recordatorios automáticos y control de ingresos diarios.',
    },
    {
      id: 'gimnasios',
      name: 'Gimnasios y Estudios',
      entities: ['Miembros', 'Entrenadores', 'Cupos de clase'],
      flow: 'Control de membresías, vencimiento de mensualidades, reserva de cupos en clases grupales o sesiones personalizadas.',
    },
  ],
  flowTitle: 'Cómo funciona el reagendamiento automático por WhatsApp',
  steps: [
    {
      actor: 'Cliente o alumno',
      action:
        'Escribe por WhatsApp en lenguaje natural: «Hola, mañana no podré ir a mi clase de manejo de las 4pm, ¿la podemos mover al jueves?»',
    },
    {
      actor: 'Agente IA + API de citas',
      action:
        'Identifica al usuario, valida las políticas de cancelación del negocio y consulta los horarios libres del instructor y el vehículo para el jueves.',
    },
    {
      actor: 'Confirmación en tiempo real',
      action:
        'Ofrece las opciones disponibles, libera el espacio del miércoles, actualiza el calendario y notifica al negocio automáticamente.',
    },
  ],
  engineeringTitle: 'Enfoque de ingeniería',
  goals: [
    'Diseño multi-tenant con aislamiento de datos por negocio',
    'Módulos activables por configuración (feature flags)',
    'Integración desacoplada con WhatsApp Business API y modelos de IA mediante function calling',
    'Interfaz web rápida y responsiva, pensada para la operación diaria desde escritorio o móvil',
  ],
  stackTitle: 'Stack previsto',
  stack: [
    { name: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS'], tone: 'interface' as Tone },
    {
      name: 'Backend',
      items: ['Node.js / Serverless Functions', 'Base de datos multi-tenant'],
      tone: 'server' as Tone,
    },
    {
      name: 'Integraciones',
      items: ['WhatsApp Business Cloud API', 'LLM con function calling'],
      tone: 'language' as Tone,
    },
  ],
  ctaTitle: '¿Tu negocio vive de las citas?',
  ctaText:
    'Escríbeme si te interesa probarlo cuando esté listo, o si necesitas una solución a la medida de tu operación.',
  custom: 'Necesito algo a medida',
};

/** `typeof es` obliga a que cada texto exista también en inglés. */
const en: typeof es = {
  name: 'AgendaCore',
  nameNote: 'working name',
  status: 'In development · Modular SaaS',
  category: 'B2B SaaS · Logistics and booking management',
  tagline:
    'A single engine for management, smart bookings and finances, adapted to any appointment-based business.',
  seeModules: 'View modules',
  earlyAccess: 'I want early access',
  notice:
    'This project is under construction, at the architecture and MVP stage. Here I show how I am designing it; it is not a finished product yet.',
  mockup: {
    label:
      'Simulation: a client asks on WhatsApp to move a Wednesday lesson to Thursday and the calendar updates.',
    caption: 'Illustrative simulation',
    calendar: 'Schedule',
    days: ['Wed', 'Thu'],
    lesson: 'Driving lesson',
    freed: 'Freed up',
    busy: 'Booked',
    chat: [
      {
        from: 'client',
        text: "Hi, I can't make it to my 4pm driving lesson tomorrow. Can we move it to Thursday?",
      },
      {
        from: 'bot',
        text: 'Sure! On Thursday there is room at 10:00 and 16:00. Which do you prefer?',
      },
      { from: 'client', text: '16:00' },
      { from: 'bot', text: 'Done, your lesson is now on Thursday at 16:00.' },
    ],
  },
  problemTitle: 'The problem',
  problem:
    'Local service businesses (driving schools, barbershops, gyms) often run on paper calendars, isolated spreadsheets and dozens of WhatsApp messages a day to move appointments or collect payments. That leads to gaps in the schedule, billing errors and wasted admin time.',
  solutionTitle: 'The solution',
  solution:
    'A modular platform built on a shared scheduling and finance core. Each business activates only the modules it needs, while an AI WhatsApp assistant handles cancellations and rescheduling 24/7 without human intervention.',
  audienceTitle: 'Designed for',
  audience: [
    'Driving schools',
    'Gyms and training studios',
    'Barbershops and beauty salons',
    'Academies, clinics and appointment-based services',
  ],
  businessModel: 'Modular subscription based on industry and business size.',
  modulesTitle: 'One core, four modules',
  modulesIntro:
    'Every business shares the same core; each industry adapts it with its own vocabulary and workflows.',
  flagship: 'Flagship module',
  modules: [
    {
      id: 'appointments',
      flagship: true,
      name: 'Booking and Availability Engine',
      summary:
        'The heart of the system. It manages schedules, resources (instructors, barbers, vehicles, rooms), cancellation rules and real-time availability.',
      capabilities: [
        'Multi-resource, multi-branch calendar',
        'Automatic prevention of overlaps and double bookings',
        'Configurable notice policies for cancelling or moving appointments',
      ],
    },
    {
      id: 'whatsapp',
      flagship: true,
      name: 'AI WhatsApp Assistant',
      summary:
        'A natural conversational channel connected directly to the booking engine to reduce the operational load.',
      capabilities: [
        'Autonomous cancellation and rescheduling in natural language',
        'Real-time lookup of available times',
        'Automatic reminders before each appointment to reduce no-shows',
      ],
    },
    {
      id: 'finance',
      flagship: false,
      name: 'Accounting and Installments',
      summary: 'Clear financial visibility without complex accounting software.',
      capabilities: [
        'Records of income, prepaid packages and monthly fees',
        'Tracking of outstanding installments, partial payments and late-payment alerts',
        'Clear earnings reports by period, service or branch',
      ],
    },
    {
      id: 'crm',
      flagship: false,
      name: 'Client Records',
      summary: 'The complete history of every student or client in one place.',
      capabilities: [
        'Tracking of progress, sessions taken and outstanding balance',
        'History of interactions and past appointments',
      ],
    },
  ],
  industriesTitle: 'The same system, adapted to each industry',
  industriesIntro: 'Choose an industry to see how labels and workflows change.',
  entitiesLabel: 'What it manages',
  flowLabel: 'How it adapts',
  industries: [
    {
      id: 'manejo',
      name: 'Driving Schools',
      entities: ['Students', 'Instructors', 'Vehicles'],
      flow: 'Tracking of completed practical and theory hours, vehicle and instructor assignment, course installments and lesson rescheduling over WhatsApp.',
    },
    {
      id: 'barberias',
      name: 'Barbershops and Beauty',
      entities: ['Clients', 'Barbers and stylists', 'Services'],
      flow: 'Quick bookings by professional, variable duration per service, automatic reminders and daily income tracking.',
    },
    {
      id: 'gimnasios',
      name: 'Gyms and Studios',
      entities: ['Members', 'Trainers', 'Class spots'],
      flow: 'Membership management, monthly fee expiry, and spot booking for group classes or personal sessions.',
    },
  ],
  flowTitle: 'How automatic rescheduling over WhatsApp works',
  steps: [
    {
      actor: 'Client or student',
      action:
        "Writes on WhatsApp in natural language: “Hi, I can't make it to my 4pm driving lesson tomorrow. Can we move it to Thursday?”",
    },
    {
      actor: 'AI agent + bookings API',
      action:
        "Identifies the user, checks the business's cancellation policies and looks up when the instructor and vehicle are free on Thursday.",
    },
    {
      actor: 'Real-time confirmation',
      action:
        'Offers the available options, frees up the Wednesday slot, updates the calendar and notifies the business automatically.',
    },
  ],
  engineeringTitle: 'Engineering approach',
  goals: [
    'Multi-tenant design with data isolation per business',
    'Modules enabled through configuration (feature flags)',
    'Decoupled integration with the WhatsApp Business API and AI models through function calling',
    'A fast, responsive web interface designed for daily work on desktop or mobile',
  ],
  stackTitle: 'Planned stack',
  stack: [
    { name: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS'], tone: 'interface' as Tone },
    {
      name: 'Backend',
      items: ['Node.js / Serverless Functions', 'Multi-tenant database'],
      tone: 'server' as Tone,
    },
    {
      name: 'Integrations',
      items: ['WhatsApp Business Cloud API', 'LLM with function calling'],
      tone: 'language' as Tone,
    },
  ],
  ctaTitle: 'Does your business run on appointments?',
  ctaText:
    'Write to me if you would like to try it when it is ready, or if you need a solution tailored to your operation.',
  custom: 'I need something custom',
};

export const AGENDACORE: Record<Lang, typeof es> = { es, en };
