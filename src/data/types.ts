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
  /** Enfoque de Vía 2 (Taller de pago fijo o Comunidad Skool con acceso/clonado privado) */
  skoolAngle: string;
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
  /** Qué muestras en cámara como escaparate/gancho (SIN regalar código ni paso a paso completo) */
  giveForFree: string;
  /** Vía 3: venta directa del software / implementación */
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
  readinessWarning?: ReadinessWarning;
}

export const BRAND_CONFIG = {
  title: 'Centro de Mando · 3 Vías de Monetización',
  subtitle: 'Vía 1: Escaparate Live/Ads (sin regalar código) · Vía 2: Taller/Skool (acceso privado) · Vía 3: Venta Directa',
  author: 'Juan Xavier Cabello',
  domain: 'https://cabellosalirrosas.com',
  whatsappNumber: '51940713709',
  whatsappDisplay: '+51 940 713 709',
  email: 'xavier@cabellosalirrosas.com',
};

export const MASTER_LOCAL_FOLDER_PROMPT = `Actúa como mi arquitecto de software y estratega comercial (uso estrictamente interno). Mi modelo de monetización tiene 3 vías claras y PROTEGE mis repositorios:
- VÍA 1 (Contenido / Publicidad): En mis Lives y videos muestro el software ya terminado funcionando y explico la lógica de alto nivel o enfoque de prompt con IA/Vibe Coding como gancho — SIN regalar el código ni el paso a paso completo.
- VÍA 2 (Taller de pago fijo de días/semanas o Comunidad Skool por suscripción): Quien quiere ahorrarse meses autodidactas aprende el paso a paso real conmigo y SÍ recibe acceso privado para clonar y adaptar el proyecto.
- VÍA 3 (Venta Directa del Software / Implementación): Quien no quiere construirlo me paga directamente por el software listo e implementado con su marca.

Audita esta carpeta local siguiendo estrictamente estos pasos en orden:

1. DIAGNÓSTICO DEL PROYECTO LOCAL:
   - Inspecciona archivos, dependencias, scripts, estado real del código y si ya existe un repositorio remoto en GitHub (\`git remote -v\`).
   - Dime con total honestidad qué está completo, qué está a medias y qué falta para que sea demostrable en vivo y vendible sin errores.

2. TERMINAR Y DEJAR LISTO PARA DEMOSTRAR Y VENDER:
   - Si todavía no tiene una estructura profesional (build limpio, manejo de errores, \`.env.example\`, diseño responsive, despliegue para Cloudflare Pages), créala.
   - Si ya estaba avanzado pero incompleto o con errores de compilación, termínalo y verifica que el build (\`npm run build\` / tests) pase en verde.
   - Mantén claves/secretos fuera de Git (\`.env\` en \`.gitignore\`).

3. DOCUMENTACIÓN INTERNA DE 3 VÍAS (\`README.md\`):
   - Redacta un \`README.md\` orientado a mí y a alumnos autorizados (Taller/Skool), que incluya:
     * Problema concreto que resuelve y transformación emocional (Antes → Después).
     * Qué enseñar en el Live como gancho/escaparate visual (qué mostrar y qué lógica de prompt comentar SIN regalar el código).
     * Cómo entregarlo a alumnos del Taller/Skool (pasos rápidos de clonado y personalización).
     * Qué incluye la venta directa / implementación llave en mano y cómo desplegarlo.

4. REPOSITORIO PRIVADO EN GITHUB (SOLICITAR SI NO EXISTE):
   - REGLA DE PRIVACIDAD: Recomienda mantener el repositorio en **Privado** para que nadie lo clone gratis desde redes sociales (solo alumnos pagos del Taller/Skool o clientes).
   - Si la carpeta YA está vinculada a GitHub: haz commit limpio y sube los cambios (\`git push\`), actualizando descripción y topics.
   - Si la carpeta NO está guardada ni vinculada a GitHub todavía: deja todo compilado con \`git init\` y commit inicial en local, y PÍDEME el nombre o URL del repositorio privado antes de hacer push.

5. FICHA RESUMEN PARA MI CENTRO DE MANDO (\`cabellosalirrosas.com\`):
   - Entrégame en 10 líneas: Nombre comercial, Gancho 0-15 s, 3 dolores, qué mostrar en el Live (Vía 1), cómo presentarlo en Taller/Skool (Vía 2), precio de venta directa (Vía 3) y estado real (Listo / Falta pulir).`;

export const HORMOZI_MODEL_META: Record<
  HormoziModel,
  { label: string; short: string; description: string }
> = {
  'gratis-implementacion': {
    label: 'Escaparate Live (Ads) → Taller/Skool o Venta Directa',
    short: 'Escaparate + Skool / Venta',
    description: 'Muestras la app terminada y la lógica general en vivo sin regalar código (Vía 1); derivas a Taller/Skool con acceso privado (Vía 2) o vendes el software implementado (Vía 3).',
  },
  'lead-magnet-membresia': {
    label: 'Demo Visual (Ads) → Skool / Academia o Licencia',
    short: 'Demo Live + Skool / Acceso',
    description: 'Usas la demo interactiva en cámara para retener audiencia (Vía 1); conviertes a Taller/Skool (Vía 2) o vendes acceso/licencia directa (Vía 3).',
  },
  'demo-done-for-you': {
    label: 'Showcase / Auditoría Live → Taller/Skool o Llave en Mano',
    short: 'Showcase + Llave en Mano',
    description: 'Muestras el resultado real en vivo sin entregar planos completos (Vía 1); quien quiere aprender entra al Taller/Skool (Vía 2) y quien lo quiere ya hecho paga llave en mano (Vía 3).',
  },
  'curso-gratis-acompanamiento': {
    label: 'Contenido Gancho (Ads) → Taller Pago / Skool o Producto',
    short: 'Gancho Live + Taller/Producto',
    description: 'Generas alto alcance mostrando el poder de la herramienta (Vía 1); cobras la enseñanza paso a paso en Taller/Skool (Vía 2) o el producto terminado (Vía 3).',
  },
};

export const PACKS: PackInfo[] = [
  {
    id: 'preuni',
    shortName: 'Academia PreUNI (≥18)',
    title: 'Academia Online Preuniversitaria (≥ 18 años) y Escuelas Matrices',
    subtitle: 'Escaparate de alto impacto en Lives → Taller/Skool para docentes o acceso directo para postulantes ≥ 18.',
    badge: 'Filtro alumno: ≥ 18 años con experiencia postulando',
    buyerFilter:
      '(A) Postulantes ≥ 18 años que ya postularon alguna vez (UNMSM, UNI, FFAA/PNP) que pagan acceso/academia; (B) Docentes que ven tus plataformas terminadas y entran a tu Taller/Skool para aprender a crear las suyas con Vibe Coding.',
    corePain:
      'En postulantes: miedo a volver a quedarse fuera por pocos puntos. En docentes: querer plataformas así sin pasar meses intentando programar solos.',
    hormoziMasterPlay:
      'Vía 1: Muestras el simulador terminado en vivo y explicas la idea/enfoque sin regalar código (vistas + Ads). Vía 2: Quien quiere aprender paso a paso y clonar entra a tu Taller pago o Skool. Vía 3: Postulantes ≥ 18 compran acceso o academias compran la implementación.',
    skoolAngle:
      '«No te voy a regalar el repositorio aquí, pero si quieres ahorrarte meses y aprender el paso a paso real con Vibe Coding —con acceso privado para clonar y adaptar este proyecto—, entra a mi Taller (pago fijo) o Comunidad Skool.»',
    accent: 'amber',
  },
  {
    id: 'docentes',
    shortName: 'Docentes Emprendedores',
    title: 'Herramientas, Webs, Blogs y Sistemas para Docentes Emprendedores',
    subtitle: 'Muestras el software terminado en vivo (sin regalar el código) → vendes Taller/Skool con clonado privado o venta directa.',
    badge: 'Núcleo Vibe Coding · Taller Fijo / Skool + Venta Directa',
    buyerFilter:
      'Profesores independientes, dueños de academias y creadores educativos que ven tu app terminada y prefieren pagar tu Taller/Skool (para ahorrar tiempo y clonar) o comprarte el software implementado.',
    corePain:
      'Perder meses intentando aprender de forma autodidacta, pagar suscripciones caras en dólares y no tener herramientas propias listas para monetizar.',
    hormoziMasterPlay:
      'Vía 1: Muestras la herramienta funcionando y cuentas qué le pedirías a la IA a alto nivel, SIN regalar el paso a paso ni el repo (monetizas Ads). Vía 2: Alumnos del Taller (3 días/semanas, pago fijo) o Skool (suscripción) reciben guía real + acceso para clonar. Vía 3: Venta directa del software implementado.',
    skoolAngle:
      '«Aquí en el Live ves el resultado terminado y el concepto del prompt; el paso a paso completo y el acceso privado para clonar este proyecto son exclusivos para mi Taller (pago fijo) y mi Comunidad Skool.»',
    accent: 'violet',
  },
  {
    id: 'stem',
    shortName: 'Universitarios & STEM',
    title: 'Matemáticas Universitarias y Laboratorios Visuales STEM',
    subtitle: 'Alto impacto visual en Lives (Ads) → Taller/Skool de Vibe Coding educativo o compra directa del curso/app.',
    badge: 'Escaparate Visual · Ads + Skool + Producto Directo',
    buyerFilter:
      'Estudiantes universitarios que compran el curso/acceso, y docentes de ciencias que entran a tu Taller o Skool para aprender a crear y clonar simuladores interactivos.',
    corePain:
      'Estudiantes que jalan Cálculo o Álgebra Lineal por falta de intuición visual; profesores que quieren simuladores modernos sin programarlos desde cero.',
    hormoziMasterPlay:
      'Vía 1: Los simuladores 3D/WebGL son imanes de retención y publicidad en redes (enseñas la demo terminada, no el código). Vía 2: Docentes entran a tu Taller/Skool para construir y clonar. Vía 3: Venta directa de Curso Funciones (S/ 67) o licencia.',
    skoolAngle:
      '«Si eres docente y quieres aprender a crear simuladores visuales así con Vibe Coding —y tener acceso privado al proyecto para clonarlo—, únete al próximo Taller o a la Comunidad Skool.»',
    accent: 'cyan',
  },
  {
    id: 'pymes',
    shortName: 'Pymes, Agencias & IA',
    title: 'Automatización Comercial, Webs y Agentes IA para Pymes y Agencias',
    subtitle: 'Escaparate en vivo de software terminado → Taller/Skool para aprender Vibe Coding o venta directa High-Ticket.',
    badge: 'High-Ticket B2B · Taller/Skool + Implementación Directa',
    buyerFilter:
      'Emprendedores, agencias y Pymes que ven el sistema funcionando: quienes quieren construir para sí mismos pagan el Taller/Skool; quienes quieren resultados hoy pagan implementación directa.',
    corePain:
      'No tener tiempo para ser autodidacta, pagar software caro o agencias lentas y perder clientes por falta de sistemas digitales.',
    hormoziMasterPlay:
      'Vía 1: Demuestras el software funcionando en vivo y explicas la arquitectura general sin regalar el código (Ads + autoridad). Vía 2: Invitas al Taller pago o Skool (con acceso privado al repo). Vía 3: Vendes la implementación directa llave en mano.',
    skoolAngle:
      '«Para construir sistemas así sin perder semanas por tu cuenta —y llevarte acceso privado para clonar la base—, entra al Taller intensivo o a mi suscripción en Skool.»',
    accent: 'emerald',
  },
  {
    id: 'bienestar',
    shortName: 'Bienestar & Productividad',
    title: 'Psicología Interactiva, Hábitos y Seguridad Personal',
    subtitle: 'Contenido viral de máximo alcance (Vía 1 Ads) → tráfico hacia tu Taller/Skool (Vía 2) y venta directa (Vía 3).',
    badge: 'Tráfico Masivo · Ads + Skool + Producto Directo',
    buyerFilter:
      'Audiencia masiva atraída por psicología, hábitos y seguridad que descubre tus proyectos terminados y pasa a tu Taller/Skool de Vibe Coding o compra la versión lista.',
    corePain:
      'Temas de enorme alcance en redes sociales que te permiten monetizar publicidad y llenar tus talleres de Vibe Coding.',
    hormoziMasterPlay:
      'Vía 1: Usa la app terminada como gancho viral de vistas y anuncios (sin regalar el repo). Vía 2: Invita a quienes pregunten "¿cómo hiciste esa app?" a tu Taller pago o Comunidad Skool. Vía 3: Vende acceso Pro o copia privada.',
    skoolAngle:
      '«Muchos me preguntan cómo construí esta app con IA: no regalo el código en abierto, pero dentro de mi Taller y Comunidad Skool te enseño el proceso y te doy acceso para clonarla.»',
    accent: 'rose',
  },
  {
    id: 'infra',
    shortName: 'Infra IA & Dev (Con Notas)',
    title: 'Motores de IA, Fábrica Web y Utilidades Dev (Con Estado de Madurez)',
    subtitle: '15 proyectos técnicos con notas de estado claras: qué está listo, qué falta y cómo monetizar en 3 vías.',
    badge: 'Tech / Uso Interno · Revisar Estado Antes de Prometer',
    buyerFilter:
      'Builders de Vibe Coding, devs y agencias tech que valoran infraestructura probada y ahorran semanas entrando a tu Skool o pagando el setup directo.',
    corePain:
      'Facturas altas de APIs de IA, límites de cuota y tiempo perdido configurando servidores desde cero.',
    hormoziMasterPlay:
      'Revisa la advertencia de estado: los marcados «Listos» sirven como escaparate de autoridad (Vía 1), bonus exclusivo para alumnos de Skool (Vía 2) y servicio de instalación directa (Vía 3).',
    skoolAngle:
      '«El acceso privado a esta infraestructura y el paso a paso de configuración son exclusivos para miembros de mi Taller / Comunidad Skool (o contratando el setup directo).»',
    accent: 'blue',
  },
];
