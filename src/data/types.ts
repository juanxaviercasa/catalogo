export type PackId = 'preuni' | 'docentes' | 'stem' | 'pymes' | 'bienestar' | 'infra';

export type HormoziModel =
  | 'gratis-implementacion'
  | 'lead-magnet-membresia'
  | 'demo-done-for-you'
  | 'curso-gratis-acompanamiento';

export interface PackInfo {
  id: PackId;
  shortName: string;
  title: string;
  subtitle: string;
  badge: string;
  buyerFilter: string;
  corePain: string;
  hormoziMasterPlay: string;
  accent: 'amber' | 'violet' | 'cyan' | 'emerald' | 'rose' | 'blue';
}

export interface ReadinessWarning {
  status: 'listo' | 'falta-pulir' | 'incompleto' | 'solo-interno';
  label: string;
  missing: string;
  howToContinue: string;
}

export interface SalesPlaybook {
  id: string;
  name: string;
  pack: PackId;
  hormoziModel: HormoziModel;
  hormoziModelLabel: string;
  whatItIs: string;
  liveHook: string;
  problems: [string, string, string];
  beforeFeeling: string;
  afterFeeling: string;
  giveForFree: string;
  chargeFor: string;
  priceLabel: string;
  angles: [
    { label: string; copy: string },
    { label: string; copy: string },
    { label: string; copy: string },
  ];
  liveCta: string;
  demoUrl?: string;
  repoUrl: string;
  featured?: boolean;
  tags: string[];
  /** Advertencia técnica: qué falta, si está listo o cómo continuar */
  readinessWarning?: ReadinessWarning;
}

export const BRAND_CONFIG = {
  title: 'Centro de Mando de Ofertas & Lives',
  subtitle: 'Playbook Interno Estilo Alex Hormozi · 79 Proyectos + 9 Revisión/Depuración',
  author: 'Juan Xavier Cabello',
  domain: 'https://cabellosalirrosas.com',
  whatsappNumber: '51940713709',
  whatsappDisplay: '+51 940 713 709',
  email: 'xavier@cabellosalirrosas.com',
};

export const HORMOZI_MODEL_META: Record<
  HormoziModel,
  { label: string; short: string; description: string }
> = {
  'gratis-implementacion': {
    label: 'App/Curso Gratis → Cobras Implementación',
    short: 'Gratis + Implementación',
    description: 'Regalas el método o acceso base en el Live y cobras por instalarlo, personalizarlo o dejarlo operando con su marca.',
  },
  'lead-magnet-membresia': {
    label: 'Diagnóstico/Demo Gratis → Cobras Academia/Membresía',
    short: 'Demo Gratis + Membresía',
    description: 'Dejas que el postulante pruebe gratis un simulacro o módulo y cobras la ruta completa + seguimiento semanal.',
  },
  'demo-done-for-you': {
    label: 'Auditoría Gratis en Vivo → Cobras Llave en Mano (DFY)',
    short: 'Auditoría Gratis + DFY',
    description: 'Auditas un negocio o perfil gratis en directo y vendes el montaje completo del sistema sin que el cliente toque código.',
  },
  'curso-gratis-acompanamiento': {
    label: 'Contenido Gratis → Cobras Mentoría / Resolución Guiada',
    short: 'Contenido Gratis + Mentoría',
    description: 'Liberas la explicación o laboratorio gratis para generar confianza total y cobras las sesiones de práctica y corrección.',
  },
};

export const PACKS: PackInfo[] = [
  {
    id: 'preuni',
    shortName: 'Academia PreUNI (≥18)',
    title: 'Academia Online Preuniversitaria (≥ 18 años) y Escuelas Matrices',
    subtitle: 'Ofertas para postulantes mayores de edad que ya postularon alguna vez y quieren ingresar sí o sí.',
    badge: 'Filtro estricto: ≥ 18 años con experiencia postulando',
    buyerFilter:
      'Estudiantes ≥ 18 años que ya postularon a UNMSM, UNI o FFAA/PNP. Ya saben lo que duele quedarse por pocos puntos y NO quieren repetir teoría básica: buscan método, velocidad y simulacros reales.',
    corePain:
      'Sentir que el tiempo se les escapa, presión familiar tras no ingresar antes y frustración con academias masivas donde solo copian pizarra.',
    hormoziMasterPlay:
      'En el Live resuelves ejercicios reales en vivo + regalas el diagnóstico o módulo gratuito para que prueben la plataforma hoy; cobras el programa de entrenamiento intensivo, seguimiento y plan de ingreso personalizado.',
    accent: 'amber',
  },
  {
    id: 'docentes',
    shortName: 'Docentes Emprendedores',
    title: 'Herramientas, Webs, Blogs y Sistemas para Docentes Emprendedores',
    subtitle: 'Todo para que un profesor o academia cree contenido, dé Lives brutales y venda cursos propios.',
    badge: 'B2B Educativo · Profesores, Academias & Autores',
    buyerFilter:
      'Profesores particulares, dueños de academias, psicopedagogos y creadores educativos que enseñan bien pero no tienen web, blog, embudo ni herramientas propias para escalar sus ingresos.',
    corePain:
      'Cambiar horas por dinero dando clases 1 a 1, pagar suscripciones caras en dólares (Loom, LMS, capturadores) y no saber cómo convertir seguidores de TikTok/YouTube en alumnos que pagan.',
    hormoziMasterPlay:
      'En el Live enseñas GRATIS cómo funciona la herramienta y hasta entregas el código/método abierto; cobras por implementárselo llave en mano con su dominio, su marca, pasarela y configuración lista en 48 horas.',
    accent: 'violet',
  },
  {
    id: 'stem',
    shortName: 'Universitarios & STEM',
    title: 'Matemáticas Universitarias y Laboratorios Visuales STEM',
    subtitle: 'Soluciones visuales para aprobar Cálculo, Álgebra Lineal, Estadística y Física en primeros ciclos.',
    badge: 'Universitarios · Ingeniería y Ciencias',
    buyerFilter:
      'Cachimbos y estudiantes de 1.º a 4.º ciclo de ingeniería/ciencias en riesgo de jalar Cálculo I, Álgebra Lineal o Estadística (y profesores universitarios que buscan demos visuales).',
    corePain:
      'Pánico a desaprobar cursos filtro, perder la beca o atrasarse un ciclo completo porque los profesores explican de forma abstracta sin visualización.',
    hormoziMasterPlay:
      'Abres el laboratorio visual GRATIS durante el Live para explicar un tema difícil en 5 minutos; cobras el curso estructurado paso a paso, banco de parciales resueltos o mentoría pre-examen.',
    accent: 'cyan',
  },
  {
    id: 'pymes',
    shortName: 'Pymes, Agencias & IA',
    title: 'Automatización Comercial, Webs y Agentes IA para Pymes y Agencias',
    subtitle: 'Sistemas listos para captar clientes, crear anuncios IA, generar contratos y operar mejor.',
    badge: 'High-Ticket B2B · Pymes & Agencias',
    buyerFilter:
      'Dueños de Pymes, agencias de marketing, tiendas online y profesionales de servicios en Lima/Latam que pierden clientes por falta de presencia web, videos, contratos o seguimiento rápido.',
    corePain:
      'Invertir en anuncios o tiempo en redes sin convertir leads, responder tarde en WhatsApp y operar sin sistemas ni herramientas digitales modernas.',
    hormoziMasterPlay:
      'Regalas la auditoría en vivo o el acceso gratuito a la suite Pyme / plantilla; cobras Ticket Alto por la implementación Done-For-You (instalar bots, embudos, avatares IA o landings en su negocio).',
    accent: 'emerald',
  },
  {
    id: 'bienestar',
    shortName: 'Bienestar & Productividad',
    title: 'Psicología Interactiva, Hábitos y Seguridad Personal',
    subtitle: 'Apps virales de alto alcance para atraer audiencia masiva en Lives y convertir a ofertas mayores.',
    badge: 'Viralidad + Lead Magnets + Low-Ticket',
    buyerFilter:
      'Público amplio, jóvenes profesionales, fundadores y estudiantes que conectan con psicología conductual, disciplina diaria, gestión de múltiples proyectos y privacidad digital.',
    corePain:
      'Procrastinación, saturación mental, vivir en piloto automático o desorden con contraseñas y proyectos personales.',
    hormoziMasterPlay:
      'Úsalas como imán masivo en Lives virales (regalas el acceso a la experiencia interactiva a cambio de comentar una palabra clave) y monetizas con la versión Pro, comunidad o talleres de hábitos/productividad.',
    accent: 'rose',
  },
  {
    id: 'infra',
    shortName: 'Infra IA & Dev (Con Notas)',
    title: 'Motores de IA, Fábrica Web y Utilidades Dev (Con Estado de Madurez)',
    subtitle: '15 proyectos técnicos con advertencias claras: qué está listo, qué falta pulir y cómo decidir si continuar o vender a devs/agencias.',
    badge: 'B2B Tech / Uso Interno · Revisar Estado Antes de Vender',
    buyerFilter:
      'Desarrolladores independientes, agencias digitales y freelancers tech (además de ser tu propia infraestructura para operar con costos mínimos).',
    corePain:
      'Pagar facturas altas de APIs de IA, empezar cada web desde cero, mover archivos gigantes entre nubes o perder tiempo en tareas repetitivas de despliegue y cobros.',
    hormoziMasterPlay:
      'Revisa primero la tarjeta de advertencia de cada proyecto: los que están «Listos» véndelos como setup/instalación (Gratis el método → Cobras el montaje); los que dicen «Falta pulir» o «Prototipo» complétalos o úsalos solo internamente antes de prometerlos en vivo.',
    accent: 'blue',
  },
];
