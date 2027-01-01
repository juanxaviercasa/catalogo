export interface PricingRow {
  id: string;
  offer: string;
  regularUsd: string;
  promoUsd: string;
  savingsNote: string;
  peruRef: string;
  highlight?: boolean;
}

export interface TimelineBlock {
  time: string;
  duration: string;
  label: string;
  type: 'work' | 'break' | 'qa' | 'close';
  purpose: string;
}

export interface TimezoneRow {
  region: string;
  workshopTime: string;
  fullEnd: string;
  benefit: string;
}

export interface PointABRow {
  before: string;
  after: string;
}

export interface LivePhaseScript {
  id: string;
  minutes: string;
  title: string;
  goal: string;
  checklist: string[];
  teleprompter: string;
}

export interface DailySlot {
  id: string;
  slot: string;
  time: string;
  duration: string;
  axis: string;
  targetWorkshop: string;
  accent: 'blue' | 'violet' | 'emerald';
  directSoftware: string[];
}

export interface CalendarDay {
  date: string;
  phase: 'fase1' | 'fase2' | 'intensivo';
  phaseLabel: string;
  live1: string;
  live2: string;
  live3: string;
  commercialFocus: string;
}

export interface IntensiveSyllabus {
  id: 'taller1' | 'taller2' | 'taller3';
  badge: string;
  day: string;
  title: string;
  deliverable: string;
  accent: 'blue' | 'violet' | 'emerald';
  blocks: {
    time: string;
    title: string;
    type: 'work' | 'break' | 'qa' | 'close';
    detail: string;
  }[];
}

export interface MentorshipTier {
  id: string;
  name: string;
  usd: string;
  pen: string;
  recommended?: boolean;
  includes: string[];
}

export interface LiveObjection {
  id: number;
  category: 'tecnico' | 'precio' | 'horario' | 'confianza';
  question: string;
  answer: string;
}

export const LAUNCH_META = {
  title: 'Plan Maestro Enero 2027 · Trilogía de Talleres Intensivos Docentes',
  targetAudience:
    'Docentes de colegios particulares y públicos (Perú + Latinoamérica y España) que buscan recuperar su tiempo, destacar en su institución y crear ingresos digitales.',
  dates: 'Jueves 7, Viernes 8 y Sábado 9 de enero de 2027',
  schedule: '3:00 PM – 6:00 PM (Taller didáctico) · 6:00 – 6:30 PM (Q&A) · 6:30 – 7:00 PM (Cierre Mentoría)',
  fxNote: 'Tipo de cambio BCRP cierre 31 dic 2026 / 1 ene 2027: S/ 3.48 por dólar (compra ~S/ 3.47).',
  recordingsPolicy: 'Acceso temporal por 7 días exactos tras cada intensivo (hasta el 16 de enero de 2027).',
  whatsappNumber: '(+51) 940 713 709',
  whatsappLink: 'https://wa.me/51940713709',
  yapeNumber: '(+51) 926 513 005',
  accountHolder: 'Juan Cabello',
};

export const PRICING_ROWS: PricingRow[] = [
  {
    id: 'individual',
    offer: 'Taller Intensivo Individual (3–6 PM + Q&A + cierre 7 PM + grabación 7 días)',
    regularUsd: '$39 USD',
    promoUsd: '$29 USD',
    savingsNote: 'Ahorro realista de $10 USD en vivo (sin fricción post-Live)',
    peruRef: 'S/ 100 en vivo · S/ 135 regular',
    highlight: true,
  },
  {
    id: 'combo',
    offer: 'Combo Trilogía · Los 3 Intensivos (desde el Día 4 · Jue 7, Vie 8 y Sáb 9)',
    regularUsd: '$117 USD (3 × $39)',
    promoUsd: '$79 USD',
    savingsNote:
      'Pagados por separado son $117 USD (S/ 405 = 3 × S/ 135). Ahorras $38 USD (S/ 155) vs. regular y $8 USD (S/ 50) extra vs. 3 en vivo ($87 / S/ 300). Upgrade previo: +$50 USD.',
    peruRef: 'S/ 250 combo (vs. S/ 405 regular)',
    highlight: true,
  },
  {
    id: 'software',
    offer: 'Venta Directa de Software (Frente 3 · Implementación llave en mano)',
    regularUsd: '$25 – $179 USD',
    promoUsd: 'Llave en mano',
    savingsNote: 'Para el docente o colegio que prefiere la app lista hoy',
    peruRef: 'S/ 69 – S/ 590',
  },
  {
    id: 'mentoria-1',
    offer: 'Mentoría Nivel 1 · Implementador Grupal (1 mes)',
    regularUsd: '$297 USD',
    promoUsd: 'Crédito 100% del taller',
    savingsNote: 'Descuento exclusivo por haber asistido al taller + bono en vivo',
    peruRef: 'S/ 1,000',
  },
  {
    id: 'mentoria-2',
    offer: 'Mentoría Nivel 2 · Acelerador Docente Pro (1 mes · Recomendado)',
    regularUsd: '$547 USD',
    promoUsd: 'Crédito 100% del taller',
    savingsNote: '2 sesiones 1-a-1 + 6 repos clonables + dominio y embudo',
    peruRef: 'S/ 1,800',
  },
  {
    id: 'mentoria-3',
    offer: 'Mentoría Nivel 3 · VIP Done-With-You + Ecosistema (1 mes)',
    regularUsd: '$897 USD',
    promoUsd: 'Crédito 100% del taller',
    savingsNote: '4 sesiones 1-a-1 + montaje directo + 1 año comunidad Skool',
    peruRef: 'S/ 3,000',
  },
];

export const PEDAGOGICAL_TIMELINE: TimelineBlock[] = [
  {
    time: '3:00 PM – 3:50 PM',
    duration: '50 min',
    label: 'Bloque 1 · Fundamento limpio y configuración inicial',
    type: 'work',
    purpose: 'Puesta en marcha paso a paso sin abrumar, usando solo las estructuras exactas y necesarias.',
  },
  {
    time: '3:50 PM – 4:05 PM',
    duration: '15 min',
    label: 'Pausa Activa y Nivelación 1',
    type: 'break',
    purpose: 'Descanso mental (café/agua) + tiempo para que los rezagados se emparejen y nadie se pierda.',
  },
  {
    time: '4:05 PM – 4:55 PM',
    duration: '50 min',
    label: 'Bloque 2 · Construcción guiada del núcleo del proyecto',
    type: 'work',
    purpose: 'Todos ejecutan al mismo ritmo el corazón práctico del entregable del día.',
  },
  {
    time: '4:55 PM – 5:10 PM',
    duration: '15 min',
    label: 'Pausa Activa y Nivelación 2',
    type: 'break',
    purpose: 'Descanso + soporte exprés para destrabar detalles puntuales antes del remate final.',
  },
  {
    time: '5:10 PM – 6:00 PM',
    duration: '50 min',
    label: 'Bloque 3 · Pulido final y Proyecto Terminado (6:00 PM en punto)',
    type: 'work',
    purpose: 'Prueba real, publicación/exportación limpia y entrega del kit esencial del taller.',
  },
  {
    time: '6:00 PM – 6:30 PM',
    duration: '30 min',
    label: 'Preguntas y Respuestas en Vivo (Q&A)',
    type: 'qa',
    purpose: 'Resolución abierta de dudas sobre sus entregables recién terminados y aplicación en el aula.',
  },
  {
    time: '6:30 PM – 7:00 PM',
    duration: '30 min',
    label: 'Siguiente Paso · Mentoría Grupal de 1 Mes (Cierre en punto 7:00 PM)',
    type: 'close',
    purpose: '10 min transición suave + 10 min presentación de la Mentoría con descuento exclusivo + 10 min dudas rápidas y reservas por WhatsApp/Yape.',
  },
];

export const TIMEZONES: TimezoneRow[] = [
  {
    region: 'Perú / Colombia / Ecuador (GMT-5)',
    workshopTime: '3:00 – 6:00 PM',
    fullEnd: 'hasta 7:00 PM',
    benefit: 'Terminan su proyecto a las 6 PM exactas y se quedan relajados al Q&A y cierre.',
  },
  {
    region: 'México / Centroamérica (GMT-6)',
    workshopTime: '2:00 – 5:00 PM',
    fullEnd: 'hasta 6:00 PM',
    benefit: 'Ideal para docentes de turno mañana; con las pausas comen sin apuro.',
  },
  {
    region: 'Bolivia / Venezuela (GMT-4)',
    workshopTime: '4:00 – 7:00 PM',
    fullEnd: 'hasta 8:00 PM',
    benefit: 'Salida laboral directa al bloque práctico.',
  },
  {
    region: 'Argentina / Chile / Paraguay (GMT-3)',
    workshopTime: '5:00 – 8:00 PM',
    fullEnd: 'hasta 9:00 PM',
    benefit: 'Horario vespertino perfecto de verano (vacaciones escolares en enero).',
  },
  {
    region: 'España (GMT+1)',
    workshopTime: '9:00 PM – 12:00 AM',
    fullEnd: 'hasta 1:00 AM',
    benefit: 'Terminan el taller antes de medianoche y tienen la grabación por 7 días.',
  },
];

export const DIFFERENTIATORS = [
  {
    title: 'Filosofía «Menos es Más» (Cero Relleno)',
    desc: 'Otros talleres tiran "100 prompts + 50 plantillas" para guardar y olvidar. Aquí entregas solo las estructuras exactas, suficientes y necesarias para usar al día siguiente.',
  },
  {
    title: 'Entregable Concreto Terminado a las 6:00 PM',
    desc: 'Si siguen tu paso a paso no salen con apuntes teóricos: salen con materiales listos (Jue 7), marca personal + video local (Vie 8) o Web App publicada gratis (Sáb 9).',
  },
  {
    title: 'Ritmo Pedagógico de Docente a Docente',
    desc: 'Nada de 3 horas de corrido donde la mitad se duerme. 3 bloques de 50 min + 2 pausas activas de 15 min garantizan que todos avancen juntos sin frustrarse.',
  },
  {
    title: 'Valor Percibido de S/ 1,000–3,000 por $29 USD',
    desc: 'Al desbloquear su mente y ver su proyecto funcionando en una sola tarde, la confianza hacia tu Mentoría Grupal de 1 mes fluye de forma completamente natural.',
  },
];

export const POINT_A_TO_B: PointABRow[] = [
  {
    before: 'Frustrado armando sesiones de aprendizaje, exámenes, prácticas, PAT, PEI y sílabos manualmente desde cero.',
    after: 'Genera materiales limpios, bien diagramados y listos a la primera desde su propia PC con IA sin pelear con formatos.',
  },
  {
    before: 'Vista cansada y cerebro agotado de pasar noches enteras frente a la laptop.',
    after: 'Más productivo en una fracción del tiempo: cierra la computadora tranquilo y con la mente despejada.',
  },
  {
    before: 'Desorden diario: comiendo fuera de horario, durmiendo mal y viviendo siempre apurado.',
    after: 'Come a sus horas, duerme bien y recupera el control real de su semana.',
  },
  {
    before: 'Perdiendo los mejores momentos con su familia por llevarse el trabajo del colegio a casa.',
    after: 'Comparte tiempo de calidad con su familia sin culpa ni pendientes encima.',
  },
  {
    before: 'Sintiendo que su esfuerzo no se nota o que se está quedando atrás tecnológicamente.',
    after: 'Recibe elogios de colegas, directores y estudiantes como referente innovador (y crea ingresos propios).',
  },
];

export const LIVE_CLASS_PHASES: LivePhaseScript[] = [
  {
    id: 'fase-1',
    minutes: 'Min 0 – 10',
    title: '1. Gancho, Objetivos y Promesa de Retención (Por qué quedarse)',
    goal: 'Captar atención en los primeros 30 segundos, activar el dolor Punto A → Punto B y anunciar el descuento de $10 USD al final (dispara retención para Ads).',
    checklist: [
      'Mostrar en pantalla el software o resultado YA TERMINADO desde el primer minuto.',
      'Declarar claramente qué tema se verá hoy, cuáles son los 2–3 objetivos y cómo saldrá el docente al terminar el Live.',
      'Anunciar el bono de retención: solo quienes se queden hasta el final acceden a $29 USD (en vez de $39 USD regular).',
    ],
    teleprompter:
      '«Colega, ¿cuántas horas de tu familia perdiste esta semana armando materiales a mano? Mira lo que tengo en pantalla [muestra app/material terminado]. Hoy vamos a ver exactamente [TEMA DEL LIVE]. Al terminar estos 50 minutos vas a tener claro: 1) por qué los prompts sueltos te hacen perder tiempo, 2) la estructura exacta que yo uso desde mi PC, y 3) cómo aplicarlo en tu curso sin pagar suscripciones. Quédate hasta el final porque a los que estén en vivo les voy a habilitar 10 dólares de descuento para nuestro taller intensivo de esta semana.»',
  },
  {
    id: 'fase-2',
    minutes: 'Min 10 – 35',
    title: '2. Desarrollo Pedagógico de Alto Valor (Sin regalar el código)',
    goal: 'Enseñar de verdad para que el video monetice por Ads en YouTube/Facebook, mostrando lógica, criterio y flujo real, pero protegiendo tus repositorios y el paso a paso completo.',
    checklist: [
      'Contrastar Punto A (desvelo, vista cansada, formatos rotos) vs. Punto B (descanso, familia, reconocimiento).',
      'Explicar la arquitectura mental y el enfoque «Menos es Más» con ejemplos reales en pantalla.',
      'NO compartir el repositorio ni clonar código en vivo: demostrar el resultado y el criterio de alto nivel.',
    ],
    teleprompter:
      '«Fíjate por qué la mayoría falla: descargan 100 prompts y terminan corrigiendo todo en Word a medianoche. En lugar de eso, primero defines [CRITERIO PEDAGÓGICO], luego le pasas esta estructura limpia [MUESTRA LÓGICA GENERAL], y mira cómo sale listo a la primera [MUESTRA DEMO]. Recuerda: aquí ves el mapa completo para que entiendas cómo funciona de verdad.»',
  },
  {
    id: 'fase-3',
    minutes: 'Min 35 – 45',
    title: '3. Transición Suave al Taller Intensivo (Cerrar la brecha entre saber y hacer)',
    goal: 'Conectar el aprendizaje conceptual del Live con el deseo de salir con el proyecto 100% terminado y guiado en una sola tarde.',
    checklist: [
      'Explicar la diferencia entre intentarlo solo semanas vs. terminarlo en vivo en 3 horas didácticas (3:00 a 6:00 PM) con 2 pausas de 15 min + Q&A.',
      'Recalcar el entregable exacto que se llevan terminado a las 6:00 PM + grabación disponible por 7 días.',
      'A partir del Día 4 (Lun 4 Ene): sumar el Combo Trilogía de los 3 intensivos a $79 USD (S/ 250) en vez de $117 USD (S/ 405 = 3 × S/ 135) por separado.',
    ],
    teleprompter:
      '«Una cosa es ver cómo funciona y otra es sentarte conmigo y salir a las 6 de la tarde con tu propio proyecto ya terminado y listo para usar. Como soy docente, no te voy a tener 3 horas sentado sin respiro: empezamos a las 3 PM en 3 bloques didácticos con 2 pausas de 15 minutos para descansar y emparejar a todos, cerramos tu proyecto a las 6 PM, luego resolvemos todas tus dudas en vivo y te llevas la grabación por 7 días.»',
  },
  {
    id: 'fase-4',
    minutes: 'Min 45 – 55',
    title: '4. Cierre de Venta Inmediata + Q&A (Canales Separados sin Confusión)',
    goal: 'Dar instrucciones cristalinas de pago (precio en USD + respuesta Perú solo si preguntan) y separar claramente el número de pago (Yape/BCP) del WhatsApp donde envían la captura.',
    checklist: [
      'Decir directo el precio global: $39 USD regular → $29 USD en vivo ($10 USD de descuento).',
      'Si alguien pregunta en el chat desde Perú: responder S/ 100 exactos en vivo (S/ 135 regular) por Yape/Plin.',
      'Mostrar en pantalla los 2 canales separados: número de Yape/BCP (Juan Cabello) para pagar + WhatsApp +51 940 713 709 / link de perfil para enviar la captura.',
      'Mencionar Opción C (Frente 3): si prefieres el software ya instalado llave en mano sin construirlo, escribe la palabra clave al WhatsApp.',
    ],
    teleprompter:
      '«El precio regular de este intensivo es 39 dólares. Pero por quedarte hasta el final del Live te llevas 10 dólares de descuento y entras hoy por solo 29 dólares. Ojo para no confundirse: el Yape en Perú es al (+51) 926 513 005 a nombre de Juan Cabello, y la captura de pantalla la envían a mi WhatsApp de atención (+51) 940 713 709 (o dando clic directo en el enlace fijado en mi perfil). Si prefieres el software ya instalado con tu marca, escríbeme directo al mismo WhatsApp.»',
  },
];

export const DAILY_LIVE_LOOP: DailySlot[] = [
  {
    id: 'live-1',
    slot: 'Live 1 · Mañana (Vacaciones)',
    time: '10:00 – 10:50 AM (Perú)',
    duration: '45–50 min',
    axis: 'Productividad Docente · Eliminar la carga administrativa (sesiones, exámenes, prácticas, PAT, PEI y sílabos con IA local). Ideal a las 10 AM porque en enero están de vacaciones y ya desayunaron con calma.',
    targetWorkshop: 'Intensivo 1 (Jue 7 Ene · 3–7 PM)',
    accent: 'blue',
    directSoftware: ['rale-docentes (S/ 99)', 'turniting (S/ 129)', 'libromd-workbench (S/ 119)', 'plataforma-matematica (S/ 149)'],
  },
  {
    id: 'live-2',
    slot: 'Live 2 · Tarde',
    time: '4:00 – 4:50 PM (Días 1–6 · Días 7–9 bloque Intensivo 3–7 PM)',
    duration: '45–50 min',
    axis: 'Marca & Negocio Docente · Identidad visual, logo, branding, videos locales sin suscripciones y cómo vender cursos online. A las 4 PM ya almorzaron y calientan el hábito vespertino del taller.',
    targetWorkshop: 'Intensivo 2 (Vie 8 Ene · 3–7 PM)',
    accent: 'violet',
    directSoftware: ['profesor-matematica (S/ 350)', 'talleres Landing (S/ 190)', 'loom R2 (S/ 149)', 'FullShot (S/ 69)', 'avatars (S/ 390)'],
  },
  {
    id: 'live-3',
    slot: 'Live 3 · Noche (Prime Time)',
    time: '8:30 – 9:20 PM (Perú)',
    duration: '50–55 min',
    axis: 'Innovación en el Aula · Llevar un tema difícil de tu curso a una Web App educativa interactiva publicada gratis. Máxima audiencia de docentes 25–50 años descansando en casa.',
    targetWorkshop: 'Intensivo 3 (Sáb 9 Ene · 3–7 PM)',
    accent: 'emerald',
    directSoftware: ['pizarra (S/ 149)', 'quimica-preuni (S/ 67)', 'geometria-espacio (S/ 49)', 'mundos-simulados (S/ 69)', 'curso-funciones (S/ 67)'],
  },
];

export const LAUNCH_CALENDAR: CalendarDay[] = [
  {
    date: 'Vie 1 Ene',
    phase: 'fase1',
    phaseLabel: 'Fase 1 · Día 1 (Solo Individuales)',
    live1: 'Por qué los packs de "100 prompts" no sirven para sesiones y exámenes (y el método limpio local).',
    live2: 'Cómo un docente deja de cobrar solo por hora construyendo su marca personal con IA.',
    live3: 'Demo de pizarra y mundos-simulados: cómo se ve el aula interactiva en 2027.',
    commercialFocus: 'Solo talleres individuales ($29 en vivo / $39 regular). Lanzamiento.',
  },
  {
    date: 'Sáb 2 Ene',
    phase: 'fase1',
    phaseLabel: 'Fase 1 · Día 2 (Solo Individuales)',
    live1: 'Estructura esencial para generar sesiones de aprendizaje y rúbricas limpias a la primera.',
    live2: 'Crea tu logo, paleta y branding docente con IA sin contratar diseñador.',
    live3: 'Convierte una clase teórica aburrida en una mini-web interactiva (quimica-preuni).',
    commercialFocus: 'Solo talleres individuales ($29 en vivo). Validación y primeros inscritos.',
  },
  {
    date: 'Dom 3 Ene',
    phase: 'fase1',
    phaseLabel: 'Fase 1 · Día 3 (Solo Individuales)',
    live1: 'Bancos de exámenes y prácticas con variantes sin plagio (plataforma-matematica).',
    live2: 'Videos educativos locales con IA sin pagar suscripciones (math-video-generator + loom).',
    live3: 'Visualización 3D para el aula (geometria-espacio + solidos-geometricos).',
    commercialFocus: 'Solo individuales ($29). Retención fuerte + conciencia de los 3 ejes.',
  },
  {
    date: 'Lun 4 Ene',
    phase: 'fase2',
    phaseLabel: 'Fase 2 · Día 4 (Estreno Combo $79)',
    live1: 'Planeamiento anual: PAT, PEI y sílabos ordenados sin trasnochar (rale-docentes).',
    live2: 'Tu propia página web y embudo docente en 48 h (profesor-matematica + talleres).',
    live3: 'Transforma un tema difícil en laboratorio visual (funciones + transformaciones_geometricas).',
    commercialFocus: 'ESTRENO DEL COMBO TRILOGÍA ($79 USD / S/ 250 vs. $117 USD / S/ 405 por separado · ahorra $38 / S/ 155).',
  },
  {
    date: 'Mar 5 Ene',
    phase: 'fase2',
    phaseLabel: 'Fase 2 · Día 5 (Empuje Combo)',
    live1: 'Convierte guías viejas de Word/PDF en material profesional (libromd-workbench + turniting).',
    live2: 'Reels y anuncios educativos sin miedo a cámara con IA local (avatars + FullShot).',
    live3: 'Cómo publicar tu mini-app educativa gratis en internet (mapas-planos + tabla-periodica).',
    commercialFocus: 'Empuje Combo $79 USD + upgrade de inscritos previos (+$50 USD / +S/ 150).',
  },
  {
    date: 'Mié 6 Ene',
    phase: 'fase2',
    phaseLabel: 'Fase 2 · Día 6 (Última Llamada)',
    live1: 'Último llamado Intensivo 1 (mañana Jue 7 · 3 PM): auditoría de materiales en vivo.',
    live2: 'Cómo vender tu primer curso o taller online sin pagar comisiones (zenit-plataforma-educativa).',
    live3: 'Demo completa: de idea de clase a mini-app web funcional en vivo.',
    commercialFocus: 'Urgencia real: mañana 3 PM arranca Intensivo 1 · última llamada Combo $79.',
  },
  {
    date: 'Jue 7 Ene',
    phase: 'intensivo',
    phaseLabel: 'Intensivo 1 (3:00 – 7:00 PM)',
    live1: '10:00 AM · Calentamiento final Intensivo 1: qué traer listo y últimas vacantes en vivo.',
    live2: '15:00–18:00 INTENSIVO 1: Materiales Pedagógicos IA + 18:00–18:30 Q&A + 18:30–19:00 Mentoría.',
    live3: '8:30 PM · Entregables logrados hoy + Último llamado Intensivo 2 (mañana 3 PM).',
    commercialFocus: 'Intensivo 1 + Q&A + Descuento exclusivo a Mentoría Grupal.',
  },
  {
    date: 'Vie 8 Ene',
    phase: 'intensivo',
    phaseLabel: 'Intensivo 2 (3:00 – 7:00 PM)',
    live1: '10:00 AM · Logros del Intensivo 1 + preparación en vivo del Intensivo 2.',
    live2: '15:00–18:00 INTENSIVO 2: Marketing y Marca Personal IA + 18:00–18:30 Q&A + 18:30–19:00 Mentoría.',
    live3: '8:30 PM · Logros del Intensivo 2 + Último llamado Intensivo 3 (mañana 3 PM).',
    commercialFocus: 'Intensivo 2 + Q&A + Descuento exclusivo a Mentoría Grupal.',
  },
  {
    date: 'Sáb 9 Ene',
    phase: 'intensivo',
    phaseLabel: 'Intensivo 3 (3:00 – 7:00 PM)',
    live1: '10:00 AM · Logros Intensivos 1 y 2 + calentamiento final Intensivo 3.',
    live2: '15:00–18:00 INTENSIVO 3: Web App Educativa para el Aula + 18:00–18:30 Q&A + 18:30–19:00 Mentoría.',
    live3: '20:30 Muestra de proyectos terminados + Q&A final últimos cupos Mentoría Grupal.',
    commercialFocus: 'Intensivo 3 + Cierre definitivo de cupos de Mentoría de Enero.',
  },
];

export const INTENSIVE_SYLLABI: IntensiveSyllabus[] = [
  {
    id: 'taller1',
    badge: 'Intensivo 1 · Jueves 7 Ene',
    day: 'Jueves 7 de Enero · 3:00 PM – 7:00 PM (Perú)',
    title: 'Materiales Pedagógicos con IA desde tu PC: Sesiones, Exámenes, PAT, PEI y Sílabos Listos a la Primera',
    deliverable:
      '1 sesión de aprendizaje completa + 1 examen/práctica con rúbrica impecable + estructura configurada para PAT/PEI/sílabos lista para usar todo el año escolar.',
    accent: 'blue',
    blocks: [
      {
        time: '15:00 – 15:50',
        title: 'Bloque 1 · Entorno y Estructura Esencial',
        type: 'work',
        detail: 'Por qué el chat genérico arruina formatos; configuración limpia en tu PC y las únicas 3 estructuras clave que realmente necesita un docente.',
      },
      {
        time: '15:50 – 16:05',
        title: 'Pausa Activa y Nivelación 1 (15 min)',
        type: 'break',
        detail: 'Descanso mental + tiempo para que todos terminen de dejar listo su entorno sin estrés.',
      },
      {
        time: '16:05 – 16:55',
        title: 'Bloque 2 · Producción Guiada de Sesión + Examen + Rúbrica',
        type: 'work',
        detail: 'Generación paso a paso en vivo de una sesión real de su curso, un examen con variantes y su rúbrica lista para exportar/imprimir sin rehacer márgenes.',
      },
      {
        time: '16:55 – 17:10',
        title: 'Pausa Activa y Nivelación 2 (15 min)',
        type: 'break',
        detail: 'Café, estiramiento y emparejamiento rápido de los materiales en pantalla.',
      },
      {
        time: '17:10 – 18:00',
        title: 'Bloque 3 · PAT, PEI y Sílabos + Entrega del Kit Esencial',
        type: 'work',
        detail: 'Flujo práctico para documentos largos institucionales + entrega del kit privado y depurado del taller. Proyecto terminado a las 6:00 PM.',
      },
      {
        time: '18:00 – 18:30',
        title: 'Preguntas y Respuestas (Q&A en vivo)',
        type: 'qa',
        detail: 'Resolución de casos puntuales de los docentes asistentes sobre sus materiales recién creados.',
      },
      {
        time: '18:30 – 19:00',
        title: 'Siguiente Paso y Cierre · Mentoría Grupal de 1 Mes',
        type: 'close',
        detail: '10 min transición + 10 min oferta con descuento exclusivo para asistentes + 10 min dudas rápidas y reservas por WhatsApp/Yape (cierre en punto 7:00 PM).',
      },
    ],
  },
  {
    id: 'taller2',
    badge: 'Intensivo 2 · Viernes 8 Ene',
    day: 'Viernes 8 de Enero · 3:00 PM – 7:00 PM (Perú)',
    title: 'Marketing, Marca Personal y Videos Locales con IA para Docentes que Quieren Vender Cursos',
    deliverable:
      'Identidad visual/marca docente armada + 3 guiones listos (Punto A → Punto B) + flujo local configurado para grabar/editar videos y captar alumnos por WhatsApp sin suscripciones caras.',
    accent: 'violet',
    blocks: [
      {
        time: '15:00 – 15:50',
        title: 'Bloque 1 · Posicionamiento y Branding Docente',
        type: 'work',
        detail: 'Definición clara de a qué alumno/docente ayudas, propuesta de valor, logo, paleta visual y perfiles optimizados con IA.',
      },
      {
        time: '15:50 – 16:05',
        title: 'Pausa Activa y Nivelación 1 (15 min)',
        type: 'break',
        detail: 'Descanso + revisión para que todos tengan lista su identidad base.',
      },
      {
        time: '16:05 – 16:55',
        title: 'Bloque 2 · Guiones Persuasivos + Videos Locales sin Mensualidades',
        type: 'work',
        detail: 'Creación en vivo de tus primeros 3 guiones de alto impacto y montaje de tu flujo local de producción audiovisual ahorrando suscripciones en dólares.',
      },
      {
        time: '16:55 – 17:10',
        title: 'Pausa Activa y Nivelación 2 (15 min)',
        type: 'break',
        detail: 'Descanso + soporte para emparejar las piezas visuales y de video.',
      },
      {
        time: '17:10 – 18:00',
        title: 'Bloque 3 · Tu Embudo Simple a WhatsApp + Entrega del Kit Esencial',
        type: 'work',
        detail: 'Cómo convertir visualizaciones en inscritos a tus talleres/cursos + entrega de las plantillas exactas del intensivo. Proyecto terminado a las 6:00 PM.',
      },
      {
        time: '18:00 – 18:30',
        title: 'Preguntas y Respuestas (Q&A en vivo)',
        type: 'qa',
        detail: 'Retroalimentación en directo sobre su nicho, perfiles y marca personal.',
      },
      {
        time: '18:30 – 19:00',
        title: 'Siguiente Paso y Cierre · Mentoría Grupal de 1 Mes',
        type: 'close',
        detail: '10 min transición + 10 min oferta con descuento exclusivo para asistentes + 10 min dudas rápidas y reservas por WhatsApp/Yape (cierre en punto 7:00 PM).',
      },
    ],
  },
  {
    id: 'taller3',
    badge: 'Intensivo 3 · Sábado 9 Ene',
    day: 'Sábado 9 de Enero · 3:00 PM – 7:00 PM (Perú)',
    title: 'Crea y Publica tu Propia Web App Educativa Interactiva para el Aula en Una Tarde',
    deliverable:
      'Tu propia Web App educativa interactiva de un tema real de tu curso, funcionando en celular/PC y publicada gratis en internet lista para compartir el enlace ese mismo sábado.',
    accent: 'emerald',
    blocks: [
      {
        time: '15:00 – 15:50',
        title: 'Bloque 1 · Diseño Preciso de tu Mini-App Educativa',
        type: 'work',
        detail: 'Elección de 1 tema clave de tu asignatura y redacción de la especificación exacta para que la IA construya sin errores ni rodeos.',
      },
      {
        time: '15:50 – 16:05',
        title: 'Pausa Activa y Nivelación 1 (15 min)',
        type: 'break',
        detail: 'Descanso + validación de que todos tienen lista su especificación y entorno.',
      },
      {
        time: '16:05 – 16:55',
        title: 'Bloque 2 · Construcción Guiada en Vivo',
        type: 'work',
        detail: 'Armado paso a paso de tu web educativa interactiva funcional (ejercicios dinámicos, simulador visual o tablero interactivo) directamente desde tu computadora.',
      },
      {
        time: '16:55 – 17:10',
        title: 'Pausa Activa y Nivelación 2 (15 min)',
        type: 'break',
        detail: 'Descanso + nivelación para destrabar cualquier detalle antes de publicar.',
      },
      {
        time: '17:10 – 18:00',
        title: 'Bloque 3 · Pulido Móvil + Publicación Gratis en Internet + Repo Base',
        type: 'work',
        detail: 'Adaptación a celular, subida a GitHub y publicación en Cloudflare Pages a costo $0 + prueba en vivo del enlace compartido + acceso al repo base. Publicada a las 6:00 PM.',
      },
      {
        time: '18:00 – 18:30',
        title: 'Preguntas y Respuestas (Q&A en vivo)',
        type: 'qa',
        detail: 'Revisión en vivo de los enlaces creados por los docentes asistentes.',
      },
      {
        time: '18:30 – 19:00',
        title: 'Siguiente Paso y Cierre · Mentoría Grupal de 1 Mes',
        type: 'close',
        detail: '10 min transición + 10 min oferta con descuento exclusivo para asistentes + 10 min dudas rápidas y reservas por WhatsApp/Yape (cierre en punto 7:00 PM).',
      },
    ],
  },
];

export const MENTORSHIP_TIERS: MentorshipTier[] = [
  {
    id: 'n1',
    name: 'Nivel 1 · Mentoría Grupal Implementador',
    usd: '$297 USD',
    pen: 'S/ 1,000',
    includes: [
      '8 sesiones grupales en vivo durante 1 mes (2 por semana)',
      'Acompañamiento paso a paso para crear 2–3 herramientas educativas propias',
      'Biblioteca curada de estructuras esenciales (filosofía Menos es Más)',
      'Soporte diario en grupo privado de WhatsApp',
    ],
  },
  {
    id: 'n2',
    name: 'Nivel 2 · Acelerador Docente Pro',
    usd: '$547 USD',
    pen: 'S/ 1,800',
    recommended: true,
    includes: [
      'Todo lo incluido en el Nivel 1',
      '2 sesiones privadas 1-a-1 directo con Juan Cabello',
      'Acceso privado a 6 repositorios clonables de tu catálogo para adaptar con su marca',
      'Configuración guiada de dominio propio + embudo de captación y venta',
    ],
  },
  {
    id: 'n3',
    name: 'Nivel 3 · VIP Done-With-You + Ecosistema',
    usd: '$897 USD',
    pen: 'S/ 3,000',
    includes: [
      'Todo lo incluido en el Nivel 2',
      '4 sesiones privadas 1-a-1 (1 por semana durante todo el mes)',
      'Montaje directo contigo de su plataforma educativa principal + branding',
      '1 año completo de acceso a tu futura Comunidad Skool desde febrero 2027',
    ],
  },
];

export const LIVE_OBJECTIONS: LiveObjection[] = [
  {
    id: 1,
    category: 'tecnico',
    question: '«Profe, yo no sé programar / soy de letras / me cuesta la tecnología»',
    answer:
      'Justamente por eso lo diseñé yo, que soy docente y no te voy a hablar en chino técnico. No vas a programar líneas de código a mano: vas a aprender a darle instrucciones claras a la IA paso a paso. Además, puse 2 pausas de 15 minutos para que nadie se atrase y todos avancemos juntos.',
  },
  {
    id: 2,
    category: 'precio',
    question: '«¿Y si estoy en Perú? ¿Cuánto tengo que yapear?»',
    answer:
      'Para Perú te lo dejo súper simple y sin comisiones por Yape o Plin: en vivo son 100 soles exactos (precio regular 135 soles). Si llevas los 3 por separado serían 405 soles (3 × 135), pero con el Combo de los 3 intensivos pagas solo 250 soles (ahorras 155 soles). El Yape va al (+51) 926 513 005 a nombre de Juan Cabello y la captura me la envías al WhatsApp (+51) 940 713 709.',
  },
  {
    id: 3,
    category: 'horario',
    question: '«No puedo conectarme de 3 a 6 PM porque trabajo / estoy en otro país»',
    answer:
      'No te preocupes: tu inscripción incluye la grabación completa disponible por 7 días para que la veas con calma en tu horario, pauses y saques tu proyecto terminado esa misma semana.',
  },
  {
    id: 4,
    category: 'horario',
    question: '«¿Por qué la grabación dura solo 7 días y no para siempre?»',
    answer:
      'Porque siendo sinceros entre docentes, lo que es "de por vida" lo guardamos en una carpeta y nunca lo abrimos. Con 7 días te aseguro que lo ves esta misma semana, terminas tu proyecto y recuperas tu inversión en tiempo desde el día uno.',
  },
  {
    id: 5,
    category: 'tecnico',
    question: '«¿Tengo que pagar suscripciones caras de IA después (ChatGPT Plus, etc.)?»',
    answer:
      'No. Precisamente mi enfoque es trabajar desde tu propia computadora con herramientas gratuitas o locales y publicar gratis en internet, para que no dependas de pagar 20 o 50 dólares todos los meses.',
  },
  {
    id: 6,
    category: 'tecnico',
    question: '«¿Mi laptop viejita o básica aguanta?»',
    answer:
      'Sí, cualquier laptop o PC con Windows o Mac y conexión normal a internet sirve perfectamente. Si tu máquina es básica, trabajamos el flujo liviano sin exigir tarjeta gráfica cara.',
  },
  {
    id: 7,
    category: 'confianza',
    question: '«¿Cuál es la diferencia con cursos gratis de YouTube o talleres de S/ 50?»',
    answer:
      'Los talleres baratos te tiran 100 prompts y 50 plantillas para que guardes y nunca uses; YouTube te da piezas sueltas donde pierdes semanas. Aquí aplicamos Menos es Más: te doy solo lo exacto y necesario para que a las 6:00 PM salgas con tu proyecto real terminado y funcionando.',
  },
  {
    id: 8,
    category: 'precio',
    question: '«Hoy no tengo el dinero / me pagan en dos días»',
    answer:
      'Tranquilo, justamente por eso no puse un salto exagerado: hoy en vivo te ahorras $10 USD entrando a $29 USD (S/ 100 en Perú), y si cobras en dos días igual puedes entrar al precio regular súper accesible de $39 USD (S/ 135 en Perú).',
  },
  {
    id: 9,
    category: 'precio',
    question: '«Ya me inscribí a 1 taller ayer a $29 y ahora quiero el Combo de los 3 ($79)»',
    answer:
      '¡Claro que sí! Te reconozco el 100% de tus $29 USD (o S/ 100) y solo abonas la diferencia ($50 USD o S/ 150 en Perú) enviando tu captura al WhatsApp para llevarte los 3 días completos.',
  },
  {
    id: 10,
    category: 'confianza',
    question: '«¿Entregan certificado? ¿Sirve para escalafón?»',
    answer:
      'Te entrego constancia de participación del taller, pero quiero ser 100% honesto contigo: este intensivo no es un papel para archivar, es para que domines la herramienta hoy, ahorres horas cada semana y te luzcas con resultados reales frente a tus alumnos y tu director.',
  },
];
