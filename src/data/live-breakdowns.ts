export interface LiveMinuteBlock {
  range: string;
  phase: 'hook' | 'problem' | 'teach' | 'demo' | 'close';
  title: string;
  whatToShow: string;
  talkingPoints: string[];
}

export interface LiveClassBreakdown {
  key: string; // matches `${day.date}-l1` | `-l2` | `-l3`
  date: string;
  slotLabel: string;
  time: string;
  duration: string;
  phaseTag: 'Fase 1 · Solo Individuales' | 'Fase 2 · Combo $79 Activo' | 'Día de Intensivo';
  targetWorkshop: 'Intensivo 1 (Jue 7)' | 'Intensivo 2 (Vie 8)' | 'Intensivo 3 (Sáb 9)' | 'Mentoría Grupal';
  headline: string;
  adsValueObjective: string;
  screenAssets: string[];
  protectRule: string;
  openingHook: string;
  timeline: LiveMinuteBlock[];
  directSoftwareOffer: string;
}

function buildStandardLive(params: {
  key: string;
  date: string;
  slotLabel: string;
  time: string;
  phaseTag: LiveClassBreakdown['phaseTag'];
  targetWorkshop: LiveClassBreakdown['targetWorkshop'];
  headline: string;
  adsValueObjective: string;
  screenAssets: string[];
  openingHook: string;
  commonMistake: string[];
  teachingTitle: string;
  teachingShow: string;
  teachingPoints: string[];
  caseTitle: string;
  caseShow: string;
  casePoints: string[];
  directSoftwareOffer: string;
  includeCombo: boolean;
}): LiveClassBreakdown {
  const offerLines = params.includeCombo
    ? [
        'Oferta Individual en vivo: $29 USD (regular $39 USD · ahorras $10 USD). Si preguntan en Perú: S/ 100 en vivo / S/ 135 regular.',
        'Combo Trilogía (Jue 7, Vie 8 y Sáb 9): $79 USD (S/ 250 Perú) frente a $117 USD (S/ 405) por separado — ahorras $38 USD / S/ 155.',
        'Si ya compraste 1 taller antes ($29 / S/ 100), sube al Combo pagando solo $50 USD (S/ 150) de diferencia.',
      ]
    : [
        'Oferta Fase 1 (Solo Individual · máxima claridad): $29 USD en vivo (regular $39 USD · ahorras $10 USD).',
        'Si preguntan desde Perú: Yape/Plin S/ 100 exactos en vivo (regular S/ 135).',
        'Horario: 3:00–6:00 PM taller didáctico (3 bloques + 2 pausas de 15 min) + 6:00–6:30 PM Q&A + grabación 7 días.',
      ];

  return {
    key: params.key,
    date: params.date,
    slotLabel: params.slotLabel,
    time: params.time,
    duration: '50–55 min',
    phaseTag: params.phaseTag,
    targetWorkshop: params.targetWorkshop,
    headline: params.headline,
    adsValueObjective: params.adsValueObjective,
    screenAssets: params.screenAssets,
    protectRule:
      'Enseña criterio pedagógico, flujo de trabajo real y resultado terminado (alto valor para Ads), pero NO entregues tu repositorio ni el paso a paso completo de código en el Live.',
    openingHook: params.openingHook,
    directSoftwareOffer: params.directSoftwareOffer,
    timeline: [
      {
        range: '00:00 – 06:00',
        phase: 'hook',
        title: 'Gancho Visual + Objetivos de la Clase + Bono de Retención',
        whatToShow: `Pantalla compartida con el resultado terminado (${params.screenAssets[0]}) desde el segundo 1.`,
        talkingPoints: [
          `Abre directo con el gancho: ${params.openingHook}`,
          `Declara el objetivo real de hoy: ${params.adsValueObjective}`,
          'Anuncia el bono de retención: quienes se queden hasta el final acceden a $10 USD de descuento ($29 USD en vez de $39 USD) para salir con su proyecto terminado.',
        ],
      },
      {
        range: '06:00 – 14:00',
        phase: 'problem',
        title: 'Diagnóstico del Dolor Docente (Punto A) y Error Común',
        whatToShow: 'Ejemplo real del método tradicional lento o un resultado genérico mal formateado de ChatGPT.',
        talkingPoints: params.commonMistake,
      },
      {
        range: '14:00 – 34:00',
        phase: 'teach',
        title: `Clase Central Monetizable (20 min): ${params.teachingTitle}`,
        whatToShow: params.teachingShow,
        talkingPoints: params.teachingPoints,
      },
      {
        range: '34:00 – 43:00',
        phase: 'demo',
        title: `Caso Práctico Antes vs. Después + Puente al Taller: ${params.caseTitle}`,
        whatToShow: params.caseShow,
        talkingPoints: [
          ...params.casePoints,
          `Puente natural hacia ${params.targetWorkshop}: «Entender la lógica te abre los ojos; sentarte conmigo 3 horas con 2 pausas de nivelación te deja tu proyecto listo a las 6:00 PM».`,
        ],
      },
      {
        range: '43:00 – 55:00',
        phase: 'close',
        title: 'Cierre en Vivo + Canales Separados + Q&A de Retención',
        whatToShow: 'Banner en pantalla con precios USD + Yape (+51) 926 513 005 (Juan Cabello) + WhatsApp capturas (+51) 940 713 709.',
        talkingPoints: [
          ...offerLines,
          'Canales separados sin confusión: Yape al (+51) 926 513 005 a nombre de Juan Cabello → enviar captura al WhatsApp (+51) 940 713 709 (o link fijado en perfil).',
          `Frente 3 (Software directo): ${params.directSoftwareOffer}`,
          'Responde preguntas reales del chat 5–7 min para mantener alta retención para YouTube/Facebook Ads.',
        ],
      },
    ],
  };
}

export const LIVE_BREAKDOWNS: Record<string, LiveClassBreakdown> = {
  // ======================= DÍA 1 · VIE 1 ENE (FASE 1) =======================
  'Vie 1 Ene-l1': buildStandardLive({
    key: 'Vie 1 Ene-l1',
    date: 'Vie 1 Ene',
    slotLabel: 'Live 1 · Mañana',
    time: '10:00 – 10:50 AM',
    phaseTag: 'Fase 1 · Solo Individuales',
    targetWorkshop: 'Intensivo 1 (Jue 7)',
    headline: 'Por qué los packs de "100 prompts" te hacen perder tiempo en sesiones y exámenes (y el método limpio local)',
    adsValueObjective:
      'Que el docente comprenda la estructura de 3 capas (contexto curricular + plantilla limpia + verificación) para dejar de corregir formatos rotos de madrugada.',
    screenAssets: ['Documento limpio de sesión + examen generado localmente', 'Comparativa contra un copy-paste descuadrado de ChatGPT'],
    openingHook:
      '«¿Alguna vez descargaste un PDF con 100 prompts para docentes y al final terminaste armando tu sesión en Word a las 11 de la noche? Hoy te muestro por qué pasa eso y cómo resolverlo a la primera.»',
    commonMistake: [
      'El síndrome del coleccionista: guardar 100 prompts genéricos que no conocen competencias, capacidades ni el formato real de tu colegio.',
      'El costo oculto del copy-paste: tablas rotas, negritas raras, fórmulas descuadradas y vista cansada arreglando márgenes.',
      'Contraste emocional: pasar de trasnochar y comer fuera de hora a cerrar la laptop tranquilo con tiempo para tu familia.',
    ],
    teachingTitle: 'El Método Limpio Local de 3 Capas (Filosofía Menos es Más)',
    teachingShow: 'Esquema visual en pantalla de las 3 capas + demostración en vivo de una generación limpia de sesión sin editar márgenes.',
    teachingPoints: [
      'Capa 1 (Identidad de tu curso): grado, área, enfoque del colegio y nivel real de tus estudiantes en 1 solo bloque reutilizable.',
      'Capa 2 (Esqueleto fijo): darle a la IA la estructura exacta de inicio-desarrollo-cierre y tabla de evaluación ANTES de pedir contenido.',
      'Capa 3 (Salida lista para imprimir desde tu PC): por qué generar Markdown/HTML/PDF estructurado localmente elimina el retrabajo manual en Word.',
      'Regla práctica: necesitas solo 3 estructuras bien diseñadas para todo el año, no 100 prompts sueltos.',
    ],
    caseTitle: 'De 3 horas de trasnoche a 12 minutos con formato impecable',
    caseShow: 'Comparativa lado a lado del archivo viejo vs. la sesión y examen limpios generados hoy.',
    casePoints: [
      'Muestra el tiempo real ahorrado por semana (entre 6 y 10 horas semanales recuperadas).',
      'Destaca cómo el director y los alumnos perciben un material de nivel editorial.',
    ],
    directSoftwareOffer: 'Si ya quieres la herramienta lista sin construirla: rale-docentes (S/ 99) o libromd-workbench (S/ 119).',
    includeCombo: false,
  }),

  'Vie 1 Ene-l2': buildStandardLive({
    key: 'Vie 1 Ene-l2',
    date: 'Vie 1 Ene',
    slotLabel: 'Live 2 · Tarde',
    time: '4:00 – 4:50 PM',
    phaseTag: 'Fase 1 · Solo Individuales',
    targetWorkshop: 'Intensivo 2 (Vie 8)',
    headline: 'Cómo un docente deja de cobrar solo por hora construyendo su marca personal con IA',
    adsValueObjective:
      'Entender el mapa de 3 piezas (nicho docente claro + contenido demostrativo + canal directo a WhatsApp) para generar ingresos propios sin depender solo de planilla.',
    screenAssets: ['Web personal profesor-matematica / perfil optimizado', 'Esquema del embudo Contenido → WhatsApp → Taller/Curso'],
    openingHook:
      '«Si enseñas 30 horas a la semana y sientes que tu sueldo tiene techo aunque te esfuerces el doble, el problema no es tu vocación: es que todavía no empaquetas lo que ya sabes.»',
    commonMistake: [
      'Creer que necesitas 100,000 seguidores o equipos caros para vender clases, asesorías o talleres propios.',
      'Subir videos explicando teoría suelta sin una propuesta clara ni un camino para que padres/colegas te contraten.',
      'Pagar 4 o 5 suscripciones mensuales en dólares que te comen la ganancia antes de vender el primer curso.',
    ],
    teachingTitle: 'Arquitectura de Marca Personal Docente Rentable con IA',
    teachingShow: 'Recorrido en vivo por tu propia web docente y la estructura de una biografía + oferta que convierte.',
    teachingPoints: [
      'Paso 1 (Posicionamiento específico): dejar de decir "profesor particular" y definir 1 problema concreto que resuelves.',
      'Paso 2 (Escaparate de autoridad): usar IA para ordenar tu mensaje, bio, portada y propuesta de valor en 30 minutos.',
      'Paso 3 (Contenido que vende sin rogar): enseñar 1 solución clara en video corto o Live y dirigir a WhatsApp.',
      'Paso 4 (Escalera simple): empezar con un taller práctico accesible antes de grabar un curso gigante que nadie pidió.',
    ],
    caseTitle: 'Docente invisible vs. Docente referente con agenda propia',
    caseShow: 'Ejemplo visual de perfil genérico vs. vitrina docente profesional (profesor-matematica + landing talleres).',
    casePoints: [
      'Muestra cómo 10 inscritos a un taller de $29 ya superan una quincena extra trabajando desde casa.',
      'Explica qué lograremos terminado a las 6 PM en el Intensivo 2 (Vie 8 Ene).',
    ],
    directSoftwareOffer: 'Si quieres tu web docente o landing ya instalada con tu marca: profesor-matematica (S/ 350) o talleres Landing (S/ 190).',
    includeCombo: false,
  }),

  'Vie 1 Ene-l3': buildStandardLive({
    key: 'Vie 1 Ene-l3',
    date: 'Vie 1 Ene',
    slotLabel: 'Live 3 · Noche',
    time: '8:30 – 9:20 PM',
    phaseTag: 'Fase 1 · Solo Individuales',
    targetWorkshop: 'Intensivo 3 (Sáb 9)',
    headline: 'Demo en vivo de pizarra y mundos-simulados: así se ve el aula interactiva en 2027',
    adsValueObjective:
      'Desbloquear la mente del docente mostrando que hoy puede crear mini-apps web interactivas propias para su materia sin ser ingeniero de sistemas.',
    screenAssets: ['Demo en vivo de pizarra interactiva', 'Demo en vivo de mundos-simulados en navegador'],
    openingHook:
      '«Mira lo que pasa cuando cambias una diapositiva estática de PowerPoint por una mini-app interactiva hecha a medida de tu clase [mueve el simulador en vivo]. Y no necesitas ser programador para tener la tuya.»',
    commonMistake: [
      'Pelear por la atención de alumnos acostumbrados a pantallas interactivas usando solo PDFs planos o copias en blanco y negro.',
      'Pensar que crear un recurso web interactivo cuesta miles de soles o requiere estudiar 4 años de ingeniería.',
      'Usar apps de terceros llenas de anuncios o en inglés que no coinciden con tu tema exacto.',
    ],
    teachingTitle: 'Cómo Piensa un Docente para Diseñar su Propia Mini-App con IA',
    teachingShow: 'Navegación en vivo por pizarra y mundos-simulados explicando las 3 decisiones pedagógicas detrás de cada pantalla.',
    teachingPoints: [
      'Regla 1 (Un solo concepto difícil por app): por qué una mini-app enfocada enseña 10 veces más que una plataforma gigante.',
      'Regla 2 (Interactividad con propósito): controles deslizantes, retroalimentación inmediata y modo práctica para el alumno.',
      'Regla 3 (Especificación pedagógica clara): cómo describirle a la IA qué debe ver el estudiante en PC y celular.',
      'Regla 4 (Alojamiento gratis en internet): cómo compartir un enlace real con tus alumnos a costo $0.',
    ],
    caseTitle: 'El efecto "Wow" frente a alumnos, padres y dirección',
    caseShow: 'Prueba rápida en vista móvil de la mini-app para demostrar que los alumnos la abren directo desde WhatsApp.',
    casePoints: [
      'Explica cómo presentar esto en tu colegio te posiciona de inmediato como el docente más innovador.',
      'Invitación al Intensivo 3 (Sáb 9 Ene) donde salen a las 6:00 PM con su propia Web App publicada gratis.',
    ],
    directSoftwareOffer: 'Si prefieres llevarte la herramienta ya lista hoy: pizarra (S/ 149) o mundos-simulados (S/ 69).',
    includeCombo: false,
  }),

  // ======================= DÍA 2 · SÁB 2 ENE (FASE 1) =======================
  'Sáb 2 Ene-l1': buildStandardLive({
    key: 'Sáb 2 Ene-l1',
    date: 'Sáb 2 Ene',
    slotLabel: 'Live 1 · Mañana',
    time: '10:00 – 10:50 AM',
    phaseTag: 'Fase 1 · Solo Individuales',
    targetWorkshop: 'Intensivo 1 (Jue 7)',
    headline: 'Estructura ganadora para generar sesiones de aprendizaje y rúbricas limpias a la primera',
    adsValueObjective:
      'Aprender la anatomía exacta de una sesión alineada a competencias + rúbrica de 4 niveles coherente sin inconsistencias pedagógicas.',
    screenAssets: ['Plantilla de sesión limpia en pantalla', 'Tabla de rúbrica analítica generada en vivo'],
    openingHook:
      '«Lo más tedioso de una sesión no es dar la clase: es llenar los cuadros de desempeño, criterios y rúbrica sin que se contradigan. Hoy te enseño la fórmula exacta para que salga alineado a la primera.»',
    commonMistake: [
      'Pedirle a la IA "hazme una sesión de X tema" sin precisar propósito, evidencia ni instrumento de evaluación.',
      'Copiar rúbricas vagas ("excelente / bueno / regular") que no sirven para calificar de forma objetiva.',
      'Perder el domingo entero ajustando tablas de Word que se parten entre páginas.',
    ],
    teachingTitle: 'Alineación Constructiva en 4 Pasos con IA Local',
    teachingShow: 'Construcción comentada de una sesión completa + su rúbrica vinculada al mismo criterio observable.',
    teachingPoints: [
      'Paso 1: Define el producto/evidencia tangible que entregará el alumno al final de la clase.',
      'Paso 2: Deriva los 3 momentos (Inicio activador, Desarrollo guiado, Cierre metacognitivo) con tiempos realistas.',
      'Paso 3: Genera la rúbrica de 4 niveles usando verbos observables que calcen 100% con la evidencia del Paso 1.',
      'Paso 4: Exportación limpia lista para presentar a coordinación académica sin corregir márgenes.',
    ],
    caseTitle: 'Auditoría en vivo: sesión genérica vs. sesión estructurada',
    caseShow: 'Comparativa directa de ambos documentos resaltando claridad, tiempos y coherencia de evaluación.',
    casePoints: [
      'Pregunta al chat qué curso/grado enseñan para mostrar cómo la misma estructura sirve para Inicial, Primaria, Secundaria o Superior.',
      'Conecta con el Bloque 2 del Intensivo 1 (Jue 7 Ene).',
    ],
    directSoftwareOffer: 'Herramienta lista para tu curso: rale-docentes (S/ 99) o plataforma-matematica (S/ 149).',
    includeCombo: false,
  }),

  'Sáb 2 Ene-l2': buildStandardLive({
    key: 'Sáb 2 Ene-l2',
    date: 'Sáb 2 Ene',
    slotLabel: 'Live 2 · Tarde',
    time: '4:00 – 4:50 PM',
    phaseTag: 'Fase 1 · Solo Individuales',
    targetWorkshop: 'Intensivo 2 (Vie 8)',
    headline: 'Crea tu logo, paleta y branding docente con IA sin contratar diseñador',
    adsValueObjective:
      'Aprender a definir identidad visual coherente (2 colores, 1 tipografía legible, estilo de portada y foto de perfil) que transmita autoridad educativa.',
    screenAssets: ['Ejemplos de kits visuales docentes', 'Comparativa de perfil amateur vs. marca personal coherente'],
    openingHook:
      '«Antes de escuchar tu primera palabra en redes, la gente decide en 3 segundos si eres un profesional confiable solo mirando tu perfil. Hoy armamos tu identidad visual docente con criterio.»',
    commonMistake: [
      'Usar 6 colores distintos, fuentes ilegibles y plantillas sobrecargadas que parecen volante genérico.',
      'Esperar meses ahorrando para una agencia de diseño antes de lanzar tu primer taller o servicio.',
      'Cambiar de estilo cada semana, impidiendo que la audiencia te reconozca al hacer scroll.',
    ],
    teachingTitle: 'Sistema Visual Docente en 4 Decisiones (Sin Ser Diseñador)',
    teachingShow: 'Demostración práctica de cómo elegir paleta por psicología educativa + generación de concepto de logo y portadas.',
    teachingPoints: [
      'Decisión 1: Psicología de color en educación (confianza, claridad y un solo color de acento para botones/llamados).',
      'Decisión 2: Cómo pedirle a la IA un isotipo minimalista que se vea nítido incluso en la foto circular de WhatsApp.',
      'Decisión 3: Plantilla base única para portadas de YouTube, Facebook y banners de Live.',
      'Decisión 4: Coherencia entre tu foto de perfil, tu nombre y el enlace directo a tu WhatsApp.',
    ],
    caseTitle: 'Transformación visual de un perfil docente en 10 minutos',
    caseShow: 'Antes y después de cabecera + bio + tarjeta de presentación digital.',
    casePoints: [
      'Por qué una marca limpia permite cobrar mejor tus clases y talleres sin regateos.',
      'Avance de lo que armarás terminado en el Bloque 1 del Intensivo 2 (Vie 8 Ene).',
    ],
    directSoftwareOffer: 'Implementación llave en mano de tu web + identidad: profesor-matematica (S/ 350).',
    includeCombo: false,
  }),

  'Sáb 2 Ene-l3': buildStandardLive({
    key: 'Sáb 2 Ene-l3',
    date: 'Sáb 2 Ene',
    slotLabel: 'Live 3 · Noche',
    time: '8:30 – 9:20 PM',
    phaseTag: 'Fase 1 · Solo Individuales',
    targetWorkshop: 'Intensivo 3 (Sáb 9)',
    headline: 'Cómo convertir una clase teórica aburrida en una mini-web interactiva (quimica-preuni)',
    adsValueObjective:
      'Descubrir la receta de 3 pasos para transformar cualquier tema memorístico (ciencias, historia, matemática o comunicación) en práctica interactiva autocorregible.',
    screenAssets: ['Demo en vivo de quimica-preuni', 'Mapa de conversión de PDF estático a módulo interactivo'],
    openingHook:
      '«Todos tenemos ese tema del sílabo donde los alumnos miran el techo a los 10 minutos. Mira cómo convertí un tema denso de química en una mini-web donde los chicos compiten por resolver bien.»',
    commonMistake: [
      'Leer diapositivas llenas de texto esperando que el estudiante retenga conceptos abstractos.',
      'Corregir 40 hojas a mano cuando una mini-web puede dar retroalimentación instantánea y explicación del error.',
      'Pensar que las mini-apps solo sirven para matemática o ciencias (sirven igual para lectura, idiomas e historia).',
    ],
    teachingTitle: 'De PDF Teórico a Experiencia Interactiva en 3 Piezas',
    teachingShow: 'Recorrido por quimica-preuni señalando cómo cada botón responde a una duda real del alumno.',
    teachingPoints: [
      'Pieza 1 (Micro-reto inmediato): empezar con un caso visual o pregunta antes de soltar la definición teórica.',
      'Pieza 2 (Feedback educativo inteligente): cuando el alumno falla, la web le explica POR QUÉ falló y le da pista.',
      'Pieza 3 (Progreso visible): puntaje o avance limpio que engancha al estudiante sin distraerlo.',
      'Cómo adaptas este mismo molde a tu asignatura en 15 minutos con IA.',
    ],
    caseTitle: 'Reacción real del alumno con PDF vs. Mini-Web Interactiva',
    caseShow: 'Resolución en vivo de 2 ejercicios dentro de quimica-preuni mostrando retroalimentación al instante.',
    casePoints: [
      'Pide al chat que escriban "el tema más difícil de su curso" y explica en voz alta cómo sería su mini-app.',
      'Invitación directa al Intensivo 3 (Sáb 9 Ene) para construir y publicar la suya.',
    ],
    directSoftwareOffer: 'Si quieres la app ya lista para usar mañana: quimica-preuni (S/ 67) o curso-funciones (S/ 67).',
    includeCombo: false,
  }),

  // ======================= DÍA 3 · DOM 3 ENE (FASE 1) =======================
  'Dom 3 Ene-l1': buildStandardLive({
    key: 'Dom 3 Ene-l1',
    date: 'Dom 3 Ene',
    slotLabel: 'Live 1 · Mañana',
    time: '10:00 – 10:50 AM',
    phaseTag: 'Fase 1 · Solo Individuales',
    targetWorkshop: 'Intensivo 1 (Jue 7)',
    headline: 'Cómo armar bancos de exámenes y prácticas con variantes sin plagio (plataforma-matematica)',
    adsValueObjective:
      'Aprender a crear exámenes tipo A, B y C con el mismo nivel de dificultad y solucionario automático para eliminar el copiado y ahorrar horas de corrección.',
    screenAssets: ['Demo en vivo de plataforma-matematica', 'Ejemplo de examen Fila A y Fila B con claves automáticas'],
    openingHook:
      '«¿Cuántas veces te tomó 2 horas armar un examen y en 5 minutos ya se pasaron las respuestas por WhatsApp? Hoy te muestro cómo generar variantes limpias con claves en minutos.»',
    commonMistake: [
      'Repetir el mismo examen de años anteriores que los alumnos ya tienen en foto.',
      'Hacer variantes manualmente donde la Fila B termina siendo mucho más difícil o tiene errores de cálculo.',
      'Dejar sin clave explicada la práctica, obligándote a resolver cada pregunta en la pizarra después.',
    ],
    teachingTitle: 'Diseño de Evaluaciones por Niveles y Variantes Isomorfas',
    teachingShow: 'Demostración en plataforma-matematica mostrando generación de ítems por dificultad (básico, intermedio, reto) + solucionario.',
    teachingPoints: [
      'Estructura por taxonomía: 40% básico (confianza), 40% aplicación intermedia y 20% pensamiento crítico.',
      'Regla de variantes isomorfas: cambiar datos/contextos manteniendo exactamente el mismo procedimiento evaluado.',
      'Verificación obligatoria: cómo pedirle a la IA que compruebe sus propias respuestas paso a paso antes de imprimir.',
      'Formato limpio listo para imprimir a doble columna ahorrando papel en el colegio.',
    ],
    caseTitle: '3 versiones de práctica + solucionario docente en 10 minutos',
    caseShow: 'Vista previa lista para imprimir de Fila A, Fila B y hoja de claves comentada.',
    casePoints: [
      'Calcula cuántas horas al bimestre ahorra un docente con 5 secciones.',
      'Puente al Intensivo 1 (Jue 7 Ene) donde cada participante sale con su examen y rúbrica terminados.',
    ],
    directSoftwareOffer: 'Si quieres el motor listo hoy mismo: plataforma-matematica (S/ 149).',
    includeCombo: false,
  }),

  'Dom 3 Ene-l2': buildStandardLive({
    key: 'Dom 3 Ene-l2',
    date: 'Dom 3 Ene',
    slotLabel: 'Live 2 · Tarde',
    time: '4:00 – 4:50 PM',
    phaseTag: 'Fase 1 · Solo Individuales',
    targetWorkshop: 'Intensivo 2 (Vie 8)',
    headline: 'Videos educativos locales con IA sin pagar suscripciones mensuales (math-video-generator + loom)',
    adsValueObjective:
      'Mostrar cómo grabar, estructurar y producir micro-clases profesionales desde tu propia PC eliminando el pago de $20–$60 mensuales en plataformas externas.',
    screenAssets: ['Demo de grabador propio tipo Loom (loom R2)', 'Muestra de video educativo generado con math-video-generator'],
    openingHook:
      '«Muchos docentes dejan de crear contenido o cursos porque Loom, CapCut Pro y herramientas de IA les cobran en dólares todos los meses. Hoy te muestro cómo producir videos limpios desde tu propia computadora.»',
    commonMistake: [
      'Grabar videos de 40 minutos sin guión donde nadie pasa del minuto 2.',
      'Pagar suscripciones mensuales en dólares que apenas usas 3 veces al mes.',
      'Atorarse 5 horas editando animaciones innecesarias en vez de publicar contenido claro y constante.',
    ],
    teachingTitle: 'Flujo Minimalista de Video Educativo Local en 3 Etapas',
    teachingShow: 'Demostración del flujo: guión corto → grabación de pantalla/pizarra → video listo para YouTube, Facebook o curso.',
    teachingPoints: [
      'Etapa 1 (Guión de retención de 5 minutos): gancho de dolor + explicación visual + cierre con pregunta o invitación.',
      'Etapa 2 (Grabación limpia sin marcas de agua): buena iluminación natural, audio claro y pantalla enfocada.',
      'Etapa 3 (Producción local): usar recursos locales y reutilizar cada grabación en formato largo (YouTube) y clips cortos (Reels/TikTok).',
      'Cálculo de ahorro anual: dejar de gastar $300–$600 al año en suscripciones repetitivas.',
    ],
    caseTitle: '1 sola grabación → 1 video largo + 3 clips de captación',
    caseShow: 'Ejemplo real de un clip educativo limpio vs. una grabación improvisada.',
    casePoints: [
      'Explica cómo este mismo sistema alimenta tus redes para monetizar Ads y llenar tus talleres.',
      'Invitación al Intensivo 2 (Vie 8 Ene) para dejar montado tu propio flujo de video y guiones.',
    ],
    directSoftwareOffer: 'Herramientas listas para instalar: loom R2 (S/ 149) o FullShot (S/ 69).',
    includeCombo: false,
  }),

  'Dom 3 Ene-l3': buildStandardLive({
    key: 'Dom 3 Ene-l3',
    date: 'Dom 3 Ene',
    slotLabel: 'Live 3 · Noche',
    time: '8:30 – 9:20 PM',
    phaseTag: 'Fase 1 · Solo Individuales',
    targetWorkshop: 'Intensivo 3 (Sáb 9)',
    headline: 'Visualización 3D en el aula: cómo explicar lo invisible (geometria-espacio + solidos-geometricos)',
    adsValueObjective:
      'Enseñar cómo los recursos visuales interactivos en el navegador multiplican la comprensión espacial y convierten al docente en referente tecnológico.',
    screenAssets: ['Demo interactiva de geometria-espacio', 'Demo de solidos-geometricos rotando en 3D en vivo'],
    openingHook:
      '«¿Alguna vez dibujaste un cubo o un prisma en la pizarra y la mitad del salón igual no veía dónde está la altura? Mira lo que pasa cuando giras el sólido en vivo frente a tus alumnos.»',
    commonMistake: [
      'Explicar fenómenos tridimensionales o dinámicos (geometría, física, biología, geografía) solo con dibujos planos 2D.',
      'Perder 15 minutos de clase dibujando y borrando gráficos en la pizarra acrílica.',
      'Creer que el 3D web necesita computadoras gamer carísimas (corre fluido en cualquier celular o proyector escolar).',
    ],
    teachingTitle: 'Pedagogía Visual Interactiva: Del Dibujo Plano al Laboratorio Web',
    teachingShow: 'Manipulación en vivo de geometria-espacio y solidos-geometricos cambiando parámetros y ángulos.',
    teachingPoints: [
      'Principio 1 (Manipulación en vivo): mover un control deslizante y ver cambiar volumen/área al instante fija el concepto.',
      'Principio 2 (Preguntas de predicción): «¿Qué pasará si duplico el radio?» → probarlo en vivo en pantalla.',
      'Principio 3 (Acceso desde el celular del alumno): enviar el enlace al grupo del salón para practicar en casa.',
      'Cómo le describes a la IA un visualizador limpio sin complicarte con código.',
    ],
    caseTitle: 'Clase tradicional en pizarra vs. Clase con laboratorio 3D propio',
    caseShow: 'Simulación de 2 minutos enseñando un teorema espacial usando la app.',
    casePoints: [
      'Recalca que hoy cierra la Fase 1 (mañana lunes se abre una sorpresa especial para quienes quieran dominar los 3 ejes).',
      'Cierre fuerte para el Intensivo 3 (Sáb 9 Ene).',
    ],
    directSoftwareOffer: 'Llévate el visualizador listo hoy: geometria-espacio (S/ 49) o pizarra (S/ 149).',
    includeCombo: false,
  }),

  // ======================= DÍA 4 · LUN 4 ENE (FASE 2 · ESTRENO COMBO) =======================
  'Lun 4 Ene-l1': buildStandardLive({
    key: 'Lun 4 Ene-l1',
    date: 'Lun 4 Ene',
    slotLabel: 'Live 1 · Mañana',
    time: '10:00 – 10:50 AM',
    phaseTag: 'Fase 2 · Combo $79 Activo',
    targetWorkshop: 'Intensivo 1 (Jue 7)',
    headline: 'Planeamiento anual sin noches en vela: PAT, PEI y sílabos ordenados con IA (rale-docentes)',
    adsValueObjective:
      'Aprender a dividir documentos institucionales largos (PAT, PEI, unidades y sílabos) en bloques coherentes para que la IA no invente ni pierda continuidad.',
    screenAssets: ['Demo de rale-docentes', 'Mapa de descomposición de un Sílabo / PAT anual en 4 bloques'],
    openingHook:
      '«Estamos en enero y en pocas semanas los colegios empiezan a pedir programación anual, unidades y sílabos. Hoy te enseño cómo armar documentos largos ordenados sin sacrificar tus vacaciones.»',
    commonMistake: [
      'Pedir un documento anual completo en un solo prompt (la IA lo hace superficial, repetitivo e incompleto).',
      'Copiar programaciones de otros colegios que no reflejan el calendario real ni las necesidades de tu institución.',
      'Dejar todo para la última semana de febrero terminando agotado antes de empezar el año escolar.',
    ],
    teachingTitle: 'Método de Construcción Modular para Documentos Largos (PAT / PEI / Sílabos)',
    teachingShow: 'Muestra en rale-docentes cómo se encadenan competencias, bimestres y evidencias manteniendo coherencia global.',
    teachingPoints: [
      'Paso 1 (Matriz maestra de 1 página): primero acuerdas con la IA el esqueleto de unidades/bimestres.',
      'Paso 2 (Expansión por bloques): generas unidad por unidad usando la matriz maestra como ancla.',
      'Paso 3 (Control de coherencia): verificas que las capacidades y productos de cierre realmente evalúen lo enseñado.',
      'Paso 4 (Reutilización anual): tu estructura queda guardada en tu PC para actualizar cada año en minutos.',
    ],
    caseTitle: 'Ahorro real en vacaciones + ESTRENO del Combo Trilogía ($79 USD)',
    caseShow: 'Tabla comparativa: 3 talleres sueltos $117 USD (S/ 405) vs. Combo $79 USD (S/ 250).',
    casePoints: [
      'Presenta por primera vez el Combo Trilogía ($79 USD / S/ 250): ahorras $38 USD (S/ 155) frente a comprarlos por separado.',
      'Aclara que quienes ya reservaron 1 taller en los días 1–3 pueden subir al Combo pagando solo $50 USD (S/ 150) de diferencia.',
    ],
    directSoftwareOffer: 'Herramienta lista para tu colegio o uso personal: rale-docentes (S/ 99).',
    includeCombo: true,
  }),

  'Lun 4 Ene-l2': buildStandardLive({
    key: 'Lun 4 Ene-l2',
    date: 'Lun 4 Ene',
    slotLabel: 'Live 2 · Tarde',
    time: '4:00 – 4:50 PM',
    phaseTag: 'Fase 2 · Combo $79 Activo',
    targetWorkshop: 'Intensivo 2 (Vie 8)',
    headline: 'Tu propia página web y embudo docente en 48 horas (profesor-matematica + talleres)',
    adsValueObjective:
      'Entender las 5 secciones exactas que debe tener una página docente para convertir visitas en mensajes de WhatsApp y ventas de talleres/cursos.',
    screenAssets: ['Web profesor-matematica en vivo', 'Landing de inscripción talleres en vivo'],
    openingHook:
      '«Cuando un padre o un colega busca tus servicios y solo le mandas un texto largo por WhatsApp, pierdes ventas. Mira cómo una página simple con 5 secciones vende por ti las 24 horas.»',
    commonMistake: [
      'Mandar a diseñar webs llenas de pestañas inútiles ("misión, visión, historia") que no invitan a inscribirse.',
      'Pagar hosting caro cada mes cuando puedes alojar tu landing profesional a costo $0.',
      'No tener un botón claro de WhatsApp visible desde el celular.',
    ],
    teachingTitle: 'Anatomía de la Landing Docente de 5 Secciones que Convierte',
    teachingShow: 'Recorrido sección por sección sobre profesor-matematica y talleres.',
    teachingPoints: [
      'Sección 1 (Titular de transformación): a quién ayudas y qué resultado concreto obtiene.',
      'Sección 2 (Dolor Punto A → Punto B): demostrar que entiendes exactamente su frustración.',
      'Sección 3 (Qué incluye + entregable concreto): claridad absoluta sin relleno.',
      'Sección 4 y 5 (Prueba social + botón directo a WhatsApp/pago): cero fricción desde celular.',
    ],
    caseTitle: 'Cómo conectar tus Lives y Reels directo a tu página y WhatsApp',
    caseShow: 'Simulación del recorrido completo: Perfil → Landing / WhatsApp → Confirmación de pago.',
    casePoints: [
      'Conecta los 3 pilares: materiales (Intensivo 1) + marca/embudo (Intensivo 2) + app propia (Intensivo 3) en el Combo $79 USD.',
    ],
    directSoftwareOffer: 'Implementación completa llave en mano: profesor-matematica (S/ 350) o talleres Landing (S/ 190).',
    includeCombo: true,
  }),

  'Lun 4 Ene-l3': buildStandardLive({
    key: 'Lun 4 Ene-l3',
    date: 'Lun 4 Ene',
    slotLabel: 'Live 3 · Noche',
    time: '8:30 – 9:20 PM',
    phaseTag: 'Fase 2 · Combo $79 Activo',
    targetWorkshop: 'Intensivo 3 (Sáb 9)',
    headline: 'Transforma un tema difícil en un laboratorio interactivo (curso-funciones + transformaciones_geometricas)',
    adsValueObjective:
      'Aprender cómo diseñar un simulador con deslizadores interactivos para que el alumno descubra reglas matemáticas o científicas experimentando.',
    screenAssets: ['Demo en vivo de curso-funciones', 'Demo en vivo de transformaciones_geometricas'],
    openingHook:
      '«¿Cómo haces para que un estudiante entienda de verdad cómo cambia una gráfica o una figura al mover un parámetro, sin memorizar fórmulas de memoria? Mira este laboratorio en vivo.»',
    commonMistake: [
      'Hacer 20 ejercicios mecánicos repetitivos sin que el alumno visualice qué está ocurriendo.',
      'Depender de software pesado que hay que instalar en cada PC del laboratorio escolar.',
      'No aprovechar el celular que el estudiante ya lleva en el bolsillo como herramienta de aprendizaje.',
    ],
    teachingTitle: 'Diseño de Mini-Laboratorios con Aprendizaje por Descubrimiento',
    teachingShow: 'Interacción en tiempo real moviendo parámetros en curso-funciones y transformaciones_geometricas.',
    teachingPoints: [
      'Paso 1: Identifica las 2 variables clave que el alumno suele confundir.',
      'Paso 2: Convierte cada variable en un control visual con efecto instantáneo en pantalla.',
      'Paso 3: Añade 3 retos guiados dentro de la misma pantalla para verificar comprensión.',
      'Paso 4: Cómo esto funciona igual en Física, Química, Economía, Música o Gramática.',
    ],
    caseTitle: 'Tu propia biblioteca de recursos interactivos para todo el 2027',
    caseShow: 'Muestra rápida de cómo el Combo Trilogía te da dominio de materiales + marca + Web Apps.',
    casePoints: [
      'Refuerza el ahorro del Combo $79 USD (S/ 250) frente a $117 USD (S/ 405) por separado.',
    ],
    directSoftwareOffer: 'Llévate el laboratorio listo hoy: curso-funciones (S/ 67).',
    includeCombo: true,
  }),

  // ======================= DÍA 5 · MAR 5 ENE (FASE 2) =======================
  'Mar 5 Ene-l1': buildStandardLive({
    key: 'Mar 5 Ene-l1',
    date: 'Mar 5 Ene',
    slotLabel: 'Live 1 · Mañana',
    time: '10:00 – 10:50 AM',
    phaseTag: 'Fase 2 · Combo $79 Activo',
    targetWorkshop: 'Intensivo 1 (Jue 7)',
    headline: 'Convierte tus guías viejas de Word y PDF en material profesional (libromd-workbench + turniting)',
    adsValueObjective:
      'Enseñar cómo reciclar, actualizar y elevar a calidad editorial guías, separatas y textos antiguos que el docente ya tiene guardados en su PC.',
    screenAssets: ['Demo de libromd-workbench', 'Demo de revisión/originalidad con turniting'],
    openingHook:
      '«Todos los docentes tenemos una carpeta llena de separatas viejas en Word con fotos borrosas y formatos desordenados. Hoy te muestro cómo transformarlas en material de nivel libro en minutos.»',
    commonMistake: [
      'Empezar desde cero cada año desperdiciando años de experiencia ya escrita en tus archivos antiguos.',
      'Entregar copias escaneadas oscuras que desmotivan al alumno antes de leer la primera línea.',
      'Publicar o compartir guías sin verificar claridad, redacción ni originalidad.',
    ],
    teachingTitle: 'Pipeline de Modernización de Separatas y Guías Docentes',
    teachingShow: 'Transformación visual en libromd-workbench + chequeo de calidad y originalidad en turniting.',
    teachingPoints: [
      'Paso 1 (Rescate limpio): extraer el contenido útil de tus PDFs/Words viejos eliminando basura de formato.',
      'Paso 2 (Reestructuración didáctica): añadir objetivos, ejemplos actualizados, cuadros resumen y ejercicios graduales.',
      'Paso 3 (Control de calidad y originalidad): revisión de redacción y coherencia antes de exportar.',
      'Paso 4 (Salida editorial limpia): PDF/imprimible profesional con tu nombre y marca docente en el pie de página.',
    ],
    caseTitle: 'Separata escaneada de hace 5 años vs. Guía editorial 2027 (a 48 h del Intensivo 1)',
    caseShow: 'Comparativa lado a lado + recordatorio de cupos para este jueves 7 a las 3:00 PM.',
    casePoints: [
      'Faltan solo 48 horas para el Intensivo 1 (Jue 7 Ene · 3:00 PM).',
      'Empuje fuerte al Combo $79 USD (S/ 250) y recordatorio de upgrade (+$50 / +S/ 150) para inscritos previos.',
    ],
    directSoftwareOffer: 'Herramientas listas hoy: libromd-workbench (S/ 119) y turniting (S/ 129).',
    includeCombo: true,
  }),

  'Mar 5 Ene-l2': buildStandardLive({
    key: 'Mar 5 Ene-l2',
    date: 'Mar 5 Ene',
    slotLabel: 'Live 2 · Tarde',
    time: '4:00 – 4:50 PM',
    phaseTag: 'Fase 2 · Combo $79 Activo',
    targetWorkshop: 'Intensivo 2 (Vie 8)',
    headline: 'Cómo hacer Reels y anuncios educativos sin miedo a la cámara usando IA local (avatars + FullShot)',
    adsValueObjective:
      'Romper el bloqueo de "me da vergüenza grabarme" enseñando 3 formatos de video de alta retención (pantalla comentada, presentación visual y avatares locales).',
    screenAssets: ['Demo de capturas/anotaciones con FullShot', 'Muestra de video con avatars'],
    openingHook:
      '«Si sabes muchísimo de tu materia pero todavía no vendes cursos porque te incomoda prender la cámara, hoy te muestro 3 formatos donde tu contenido habla por ti sin exponerte de más.»',
    commonMistake: [
      'No publicar nunca esperando tener cámara profesional, aro de luz y estudio silencioso.',
      'Hacer videos de 60 segundos sin gancho en los primeros 3 segundos (la gente desliza al instante).',
      'Pagar créditos carísimos en plataformas de avatares cuando puedes combinar capturas limpias y flujo local.',
    ],
    teachingTitle: '3 Formatos de Reels Docentes de Alta Retención Sin Pánico Escénico',
    teachingShow: 'Demostración práctica de guión de 45 seg + piezas visuales con FullShot y ejemplo de avatars.',
    teachingPoints: [
      'Formato 1 (Pantalla en acción): grabas tu material o pizarra resolviendo un error típico en 45 segundos.',
      'Formato 2 (Carrusel / Pieza visual explicada): capturas limpias anotadas con voz en off.',
      'Formato 3 (Avatar / Presentador IA): para anuncios o introducciones consistentes ahorrando tiempo de grabación.',
      'Fórmula de guión corto: Dolor real (3 s) → Solución sorprendente (30 s) → Llamado a WhatsApp (10 s).',
    ],
    caseTitle: 'Cómo armar 3 guiones listos en una sola tarde (Intensivo 2 · Vie 8)',
    caseShow: 'Lectura rápida de 1 guión real Punto A → Punto B listo para grabar.',
    casePoints: [
      'Refuerza el Combo Trilogía $79 USD (S/ 250) para cubrir los 3 intensivos de jueves, viernes y sábado.',
    ],
    directSoftwareOffer: 'Herramientas listas hoy: FullShot (S/ 69) o avatars (S/ 390).',
    includeCombo: true,
  }),

  'Mar 5 Ene-l3': buildStandardLive({
    key: 'Mar 5 Ene-l3',
    date: 'Mar 5 Ene',
    slotLabel: 'Live 3 · Noche',
    time: '8:30 – 9:20 PM',
    phaseTag: 'Fase 2 · Combo $79 Activo',
    targetWorkshop: 'Intensivo 3 (Sáb 9)',
    headline: 'Cómo publicar tu mini-app educativa gratis en internet para tus alumnos (mapas-planos + tabla-periodica)',
    adsValueObjective:
      'Quitar el miedo técnico al despliegue web explicando cómo llevar una herramienta desde tu computadora a un enlace real en internet a costo $0.',
    screenAssets: ['Demo en vivo de mapas-planos', 'Demo en vivo de tabla-periodica publicada en la web'],
    openingHook:
      '«De nada sirve tener una actividad increíble guardada solo en tu laptop. Hoy te muestro cómo publicar tu propia herramienta educativa en internet a costo cero para compartir el enlace por WhatsApp.»',
    commonMistake: [
      'Enviar archivos pesados por WhatsApp o Drive que los alumnos no pueden abrir en su celular.',
      'Pagar hosting compartido lento de $100 al año para subir una simple página educativa.',
      'Creer que publicar en internet requiere contratar a un técnico cada vez que haces un cambio.',
    ],
    teachingTitle: 'El Camino de 3 Pasos: Tu PC → Repositorio → Enlace Gratis 24/7',
    teachingShow: 'Muestra en vivo de mapas-planos y tabla-periodica funcionando en PC y en vista celular.',
    teachingPoints: [
      'Paso 1 (Diseño responsive): verificar que botones y textos se lean cómodos en pantalla de celular.',
      'Paso 2 (Respaldo seguro): guardar tu proyecto ordenado para mejorarlo cada ciclo escolar sin perder nada.',
      'Paso 3 (Publicación gratuita global): cómo Cloudflare Pages te da HTTPS, velocidad y costo $0 mensual.',
      'Uso en clase: código QR en tu ficha o enlace directo al grupo de alumnos y padres.',
    ],
    caseTitle: 'Tu enlace funcionando antes de las 6:00 PM este sábado 9',
    caseShow: 'Prueba rápida abriendo el enlace en modo móvil.',
    casePoints: [
      'Recuerda que faltan 48 horas para iniciar la trilogía (jueves 7, viernes 8 y sábado 9 · 3:00 a 7:00 PM).',
      'Último empuje fuerte al Combo $79 USD (S/ 250 vs. S/ 405 por separado).',
    ],
    directSoftwareOffer: 'Si quieres una app ya publicada con tu nombre: tabla-periodica / mapas-planos (S/ 69) o pizarra (S/ 149).',
    includeCombo: true,
  }),

  // ======================= DÍA 6 · MIÉ 6 ENE (FASE 2 · ÚLTIMA LLAMADA) =======================
  'Mié 6 Ene-l1': buildStandardLive({
    key: 'Mié 6 Ene-l1',
    date: 'Mié 6 Ene',
    slotLabel: 'Live 1 · Mañana',
    time: '10:00 – 10:50 AM',
    phaseTag: 'Fase 2 · Combo $79 Activo',
    targetWorkshop: 'Intensivo 1 (Jue 7)',
    headline: 'ÚLTIMO LLAMADO Intensivo 1 (mañana Jue 7 · 3 PM): auditoría de materiales docentes en vivo',
    adsValueObjective:
      'Aprender a detectar en 2 minutos los 5 fallos que arruinan una sesión o examen docente y cómo corregirlos antes del inicio de clases.',
    screenAssets: ['Checklist de auditoría de 5 puntos en pantalla', 'Demo rápida de corrección en vivo de un material real'],
    openingHook:
      '«Mañana jueves a las 3 de la tarde arrancamos el Intensivo 1. Antes de cerrar inscripciones, vamos a auditar en vivo cómo pasar un material docente promedio a un material de nivel impecable.»',
    commonMistake: [
      'Objetivos que no coinciden con las preguntas del examen.',
      'Instrucciones ambiguas que generan 20 preguntas repetidas durante la evaluación.',
      'Formato sobrecargado que cansa la vista del estudiante y quita tiempo al docente.',
    ],
    teachingTitle: 'Auditoría Express de 5 Puntos para Cualquier Material Docente',
    teachingShow: 'Revisión en vivo de una sesión + práctica aplicando los 5 filtros de calidad.',
    teachingPoints: [
      'Filtro 1: Claridad del propósito en 1 sola frase entendible.',
      'Filtro 2: Coherencia 1-a-1 entre actividad de clase y evaluación.',
      'Filtro 3: Gradualidad real de dificultad en prácticas y exámenes.',
      'Filtro 4 y 5: Limpieza visual (espacios en blanco) + criterios observables de calificación.',
    ],
    caseTitle: 'Urgencia real: mañana Jue 7 a las 3:00 PM arrancamos juntos',
    caseShow: 'Resumen visual del sílabo de mañana (3:00–6:00 PM en 3 bloques + 2 pausas + Q&A + grabación 7 días).',
    casePoints: [
      'Última oportunidad para entrar al precio en vivo de $29 USD (S/ 100 Perú) o llevar el Combo completo de los 3 días a $79 USD (S/ 250).',
    ],
    directSoftwareOffer: 'Implementación llave en mano: rale-docentes (S/ 99) o libromd-workbench (S/ 119).',
    includeCombo: true,
  }),

  'Mié 6 Ene-l2': buildStandardLive({
    key: 'Mié 6 Ene-l2',
    date: 'Mié 6 Ene',
    slotLabel: 'Live 2 · Tarde',
    time: '4:00 – 4:50 PM',
    phaseTag: 'Fase 2 · Combo $79 Activo',
    targetWorkshop: 'Intensivo 2 (Vie 8)',
    headline: 'Cómo vender tu primer curso o taller online sin pagar comisiones abusivas (zenit-plataforma-educativa)',
    adsValueObjective:
      'Enseñar el modelo directo de validación y cobro (taller en vivo → grabación 7 días → comunidad/plataforma propia) para retener el máximo margen.',
    screenAssets: ['Demo de zenit-plataforma-educativa', 'Esquema de validación en vivo antes de grabar un curso entero'],
    openingHook:
      '«El error #1 del docente emprendedor es encerrarse 3 meses a grabar 40 videos que nadie compra y luego regalar comisiones a terceros. Hoy te muestro cómo validar y cobrar primero en vivo.»',
    commonMistake: [
      'Grabar un curso entero antes de confirmar si la gente pagaría por resolver ese problema.',
      'Complicarse con pasarelas y plataformas caras cuando puedes cerrar tus primeros 20 alumnos por WhatsApp y Yape/PayPal.',
      'Competir por precio bajo en vez de competir por entregable terminado y acompañamiento.',
    ],
    teachingTitle: 'El Sistema Directo de 3 Pasos para Lanzar tu Primer Taller Rentable',
    teachingShow: 'Demostración de zenit-plataforma-educativa + flujo de captación y entrega simple.',
    teachingPoints: [
      'Paso 1 (Oferta irresistible): promete 1 entregable concreto en 1 tarde (filosofía Menos es Más).',
      'Paso 2 (Preventa en vivo): anuncia en Lives/redes con un ahorro realista ($10 USD) para validar demanda hoy.',
      'Paso 3 (Escala sin empezar de cero): usa las mejores grabaciones del taller para tu plataforma o comunidad propia.',
      'Cómo mantener el control total de tu base de alumnos en WhatsApp.',
    ],
    caseTitle: 'Cómo aplicar esto exactamente a tu materia desde este viernes 8',
    caseShow: 'Muestra rápida de lo que cada docente construirá en el Intensivo 2 (Vie 8 · 3:00–7:00 PM).',
    casePoints: [
      'Recordatorio: mañana jueves arranca la trilogía completa — última ventana para el Combo $79 USD (S/ 250).',
    ],
    directSoftwareOffer: 'Si quieres tu plataforma educativa propia instalada: zenit-plataforma-educativa (S/ 490) o talleres Landing (S/ 190).',
    includeCombo: true,
  }),

  'Mié 6 Ene-l3': buildStandardLive({
    key: 'Mié 6 Ene-l3',
    date: 'Mié 6 Ene',
    slotLabel: 'Live 3 · Noche',
    time: '8:30 – 9:20 PM',
    phaseTag: 'Fase 2 · Combo $79 Activo',
    targetWorkshop: 'Intensivo 3 (Sáb 9)',
    headline: 'Demo completa en vivo: de idea de clase a mini-app web funcional en minutos',
    adsValueObjective:
      'Demostrar en tiempo real el flujo completo de creación de un recurso interactivo desde una idea del chat hasta una vista previa navegable.',
    screenAssets: ['Idea elegida en vivo del chat', 'Preview funcional de mini-app educativa en el navegador'],
    openingHook:
      '«Esta noche no vamos a hablar en teoría: denme un tema difícil de sus cursos en el chat y les muestro en vivo cómo pasa de una simple idea a una experiencia interactiva real.»',
    commonMistake: [
      'Pensar que "en el demo se ve fácil pero para mi curso no aplica".',
      'Pedir demasiadas funciones a la vez y confundir a la IA en vez de construir una versión 1 limpia.',
      'No probar cómo se ve en celular antes de pasárselo a los estudiantes.',
    ],
    teachingTitle: 'Construcción Conceptual en Vivo (Paso a Paso de Alto Nivel)',
    teachingShow: 'Redacción en vivo de la especificación pedagógica (sin regalar el repo completo) + resultado interactivo.',
    teachingPoints: [
      'Paso 1: Elegir 1 tema sugerido por el chat y acotarlo a 1 objetivo medible.',
      'Paso 2: Escribir la especificación clara (qué ve el alumno, qué interactúa, qué retroalimentación recibe).',
      'Paso 3: Revisar el prototipo visual en pantalla y aplicar 2 mejoras didácticas rápidas.',
      'Paso 4: Mostrar la diferencia entre ver la demo y construir + publicar la tuya este sábado 9.',
    ],
    caseTitle: '¡Mañana arrancamos! Última llamada al Combo Trilogía ($79 USD)',
    caseShow: 'Resumen visual de los 3 días consecutivos: Jue 7 (Materiales) · Vie 8 (Marca/Marketing) · Sáb 9 (Web App).',
    casePoints: [
      'Cierre definitivo de pre-lanzamiento: $29 USD individual (S/ 100 Perú) o $79 USD los 3 intensivos (S/ 250 vs. S/ 405 regular).',
    ],
    directSoftwareOffer: 'Si quieres una app hecha a medida llave en mano: pizarra (S/ 149) o desarrollo personalizado.',
    includeCombo: true,
  }),

  // ======================= DÍAS 7, 8 Y 9 ENE (DÍAS DE INTENSIVO) =======================
  'Jue 7 Ene-l1': buildStandardLive({
    key: 'Jue 7 Ene-l1',
    date: 'Jue 7 Ene',
    slotLabel: 'Live 1 · Mañana',
    time: '10:00 – 10:50 AM',
    phaseTag: 'Día de Intensivo',
    targetWorkshop: 'Intensivo 1 (Jue 7)',
    headline: 'HOY 3:00 PM Intensivo 1: qué preparar en tu PC + 3 errores que te ahorran horas al crear materiales',
    adsValueObjective:
      'Dar una micro-clase útil sobre preparación de entorno docente limpio y resolver dudas finales antes de iniciar hoy a las 3:00 PM.',
    screenAssets: ['Checklist de 3 cosas para traer listas hoy a las 3 PM', 'Vista previa del entregable de hoy'],
    openingHook:
      '«Hoy a las 3 de la tarde hora Perú empezamos el Intensivo 1. En esta transmisión te comparto 3 claves para ordenar tus materiales del 2027 y cómo entrar a última hora si aún no reservaste.»',
    commonMistake: [
      'Llegar sin un tema real de tu curso elegido (en el taller trabajaremos directo sobre TU materia real).',
      'Tener miedo a atrasarte (recuerda las 2 pausas activas de 15 minutos para nivelar a todos).',
      'No aprovechar la grabación de 7 días si hoy tienes un cruce parcial de horario.',
    ],
    teachingTitle: 'Checklist Práctico de Productividad Docente antes de Empezar',
    teachingShow: 'Carpeta ordenada de trabajo + estructura base de sesión, examen y PAT/PEI.',
    teachingPoints: [
      'Cómo elegir tu tema real de clase para salir hoy a las 6:00 PM con material listo para usar.',
      'Por qué la filosofía Menos es Más evita el bloqueo mental.',
      'Organización de archivos locales para no perder nunca tus plantillas ni guías.',
    ],
    caseTitle: 'Últimas vacantes antes de abrir sala a las 3:00 PM',
    caseShow: 'Banner con horarios por país (3 PM PE/CO/EC · 2 PM MX · 5 PM AR/CL) + canales de pago.',
    casePoints: [
      'Quedan solo 4 horas: entra por $29 USD (S/ 100 Perú) o llévate los 3 días por $79 USD (S/ 250).',
    ],
    directSoftwareOffer: '¿Prefieres la herramienta ya hecha? Escríbeme por rale-docentes (S/ 99).',
    includeCombo: true,
  }),

  'Jue 7 Ene-l3': buildStandardLive({
    key: 'Jue 7 Ene-l3',
    date: 'Jue 7 Ene',
    slotLabel: 'Live 3 · Noche',
    time: '8:30 – 9:20 PM',
    phaseTag: 'Día de Intensivo',
    targetWorkshop: 'Intensivo 2 (Vie 8)',
    headline: 'Lo que lograron los docentes hoy en el Intensivo 1 + Último llamado Intensivo 2 (mañana 3 PM)',
    adsValueObjective:
      'Mostrar pruebas reales de transformación docente y enseñar las 3 claves para convertir tus materiales en tu primera oferta educativa digital.',
    screenAssets: ['Capturas/resultados logrados hoy en el Intensivo 1', 'Vista previa del kit de Marca Personal de mañana'],
    openingHook:
      '«Acabamos de terminar el Intensivo 1 hace una hora y mira los materiales limpios que sacaron colegas que hoy en la mañana creían que la IA no era para ellos. Mañana toca Marca Personal y Ventas.»',
    commonMistake: [
      'Tener materiales espectaculares guardados en tu PC sin saber cómo mostrar tu valor al mundo.',
      'Pensar que "ya pasó el Taller 1 y ya no puedo sumarme" (cada intensivo es 100% independiente y el 1 tiene grabación 7 días).',
      'Seguir dependiendo de un solo ingreso cuando ya tienes conocimiento valioso.',
    ],
    teachingTitle: 'De Docente Productivo a Docente con Marca Propia (3 Claves)',
    teachingShow: 'Cómo pasar del material creado hoy a un taller/curso vendible en redes.',
    teachingPoints: [
      'Clave 1: Empaqueta 1 solución concreta que ya dominas en tu curso.',
      'Clave 2: Usa tus propios materiales limpios como prueba visual en tus videos.',
      'Clave 3: Conecta tu perfil a un mensaje claro en WhatsApp.',
    ],
    caseTitle: 'Mañana Viernes 8 a las 3:00 PM: Intensivo 2 (Marketing y Marca Personal)',
    caseShow: 'Resumen del sílabo de mañana (3 bloques + 2 pausas + Q&A + grabación 7 días).',
    casePoints: [
      'Puedes entrar solo a mañana por $29 USD (S/ 100 Perú) o llevarte los 3 (incluye grabación de hoy) por $79 USD (S/ 250).',
    ],
    directSoftwareOffer: 'Implementación directa de tu web docente: profesor-matematica (S/ 350).',
    includeCombo: true,
  }),

  'Vie 8 Ene-l1': buildStandardLive({
    key: 'Vie 8 Ene-l1',
    date: 'Vie 8 Ene',
    slotLabel: 'Live 1 · Mañana',
    time: '10:00 – 10:50 AM',
    phaseTag: 'Día de Intensivo',
    targetWorkshop: 'Intensivo 2 (Vie 8)',
    headline: 'HOY 3:00 PM Intensivo 2: cómo definir tu nicho docente y 3 guiones ganadores antes de empezar',
    adsValueObjective:
      'Dar una clase práctica sobre cómo redactar un titular de oferta docente irresistible usando el contraste Punto A → Punto B.',
    screenAssets: ['Fórmula de titular Punto A → Punto B', 'Ejemplo de bio + oferta docente limpia'],
    openingHook:
      '«Hoy a las 3 PM armamos tu marca personal docente y tu flujo local de videos. En esta transmisión te regalo la fórmula exacta para escribir tu oferta en 2 líneas sin sonar a vendedor.»',
    commonMistake: [
      'Presentarte solo por tu título universitario en vez de por el problema que resuelves.',
      'Querer hablarle a todo el mundo y terminar no conectando con nadie.',
      'Gastar en herramientas caras antes de tener claros tus primeros 3 guiones.',
    ],
    teachingTitle: 'Fórmula de Posicionamiento Docente en 2 Líneas',
    teachingShow: 'Redacción en vivo de 3 ejemplos con temas que proponga el chat.',
    teachingPoints: [
      'Estructura: "Ayudo a [TIPO DE ALUMNO/DOCENTE] a lograr [PUNTO B] sin [DOLOR PUNTO A]".',
      'Cómo sacar 3 temas de video de alta retención a partir de las 3 preguntas que más te hacen tus alumnos.',
      'Qué preparar para aprovechar al máximo el Intensivo 2 hoy a las 3:00 PM.',
    ],
    caseTitle: 'Últimas horas para entrar al Intensivo 2 hoy a las 3:00 PM',
    caseShow: 'Banner con precios ($29 USD / S/ 100 Perú) + opción Combo $79 USD (con grabación de ayer).',
    casePoints: [
      'A las 6:00 PM sales con identidad visual, 3 guiones listos y sistema local de video configurado.',
    ],
    directSoftwareOffer: 'Si prefieres tu web y landing lista hoy: talleres Landing (S/ 190).',
    includeCombo: true,
  }),

  'Vie 8 Ene-l3': buildStandardLive({
    key: 'Vie 8 Ene-l3',
    date: 'Vie 8 Ene',
    slotLabel: 'Live 3 · Noche',
    time: '8:30 – 9:20 PM',
    phaseTag: 'Día de Intensivo',
    targetWorkshop: 'Intensivo 3 (Sáb 9)',
    headline: 'Logros del Intensivo 2 + Último llamado Intensivo 3: mañana creamos y publicamos tu Web App educativa',
    adsValueObjective:
      'Inspirar con los avances reales del Día 2 y enseñar cómo elegir el tema perfecto para tu primera mini-app interactiva de mañana sábado.',
    screenAssets: ['Avances/testimonios del Intensivo 2', 'Muestra rápida de 2 Web Apps educativas publicadas gratis'],
    openingHook:
      '«Dos días seguidos viendo a docentes desbloquear su mente y terminar sus proyectos antes de las 6 PM. Mañana sábado cerramos con broche de oro: tu propia Web App educativa publicada gratis en internet.»',
    commonMistake: [
      'Elegir un tema demasiado gigante para tu primera app (mejor 1 tema estrella súper útil).',
      'Creer que necesitas saber HTML/JavaScript para participar mañana.',
      'Perderte el sábado por miedo técnico cuando tenemos 2 pausas de nivelación para que todos publiquen su enlace.',
    ],
    teachingTitle: 'Cómo Elegir el Tema Perfecto para tu Primera Web App Educativa',
    teachingShow: 'Matriz rápida de selección (3 preguntas) + ejemplos por especialidad (Ciencias, Letras, Primaria, PreUNI).',
    teachingPoints: [
      'Pregunta 1: ¿En qué tema se confunden más mis alumnos cada año?',
      'Pregunta 2: ¿Qué ejercicio o simulación visual les haría decir "¡ahora sí entendí!"?',
      'Pregunta 3: ¿Cómo la usaré en clase proyectada y en el celular de mis alumnos?',
    ],
    caseTitle: 'Mañana Sábado 9 · 3:00 PM: Cierre de la Trilogía',
    caseShow: 'Sílabo de mañana (Bloque 1 diseño · Bloque 2 construcción · Bloque 3 publicación gratis a costo $0).',
    casePoints: [
      'Entra a mañana por $29 USD (S/ 100 Perú) o llévate el Combo completo (con grabaciones de Jue y Vie por 7 días) a $79 USD (S/ 250).',
    ],
    directSoftwareOffer: 'Si prefieres llevarte una app ya publicada: pizarra (S/ 149) o mundos-simulados (S/ 69).',
    includeCombo: true,
  }),

  'Sáb 9 Ene-l1': buildStandardLive({
    key: 'Sáb 9 Ene-l1',
    date: 'Sáb 9 Ene',
    slotLabel: 'Live 1 · Mañana',
    time: '10:00 – 10:50 AM',
    phaseTag: 'Día de Intensivo',
    targetWorkshop: 'Intensivo 3 (Sáb 9)',
    headline: 'HOY 3:00 PM Gran Cierre (Intensivo 3): las 3 piezas de una Web App educativa que enamora a tus alumnos',
    adsValueObjective:
      'Enseñar el checklist de usabilidad escolar (móvil, feedback instantáneo y cero distracción) y abrir las últimas vacantes antes de las 3:00 PM.',
    screenAssets: ['Checklist de usabilidad educativa', 'Demo móvil rápida de una mini-app lista'],
    openingHook:
      '«Hoy sábado a las 3 de la tarde es el tercer y último intensivo de enero: cada docente sale a las 6:00 PM con su propia Web App educativa funcionando y publicada gratis en internet.»',
    commonMistake: [
      'Llenar la pantalla de texto pequeño que nadie puede leer desde el fondo del aula ni en el celular.',
      'Olvidar un botón de reinicio o nuevos ejercicios aleatorios.',
      'No validar el enlace antes de compartirlo con el grupo de estudiantes.',
    ],
    teachingTitle: '3 Reglas de Oro para que tu Mini-App Realmente Funcione en el Aula',
    teachingShow: 'Demostración práctica en modo proyector y modo celular.',
    teachingPoints: [
      'Regla 1: Tipografía grande, botones claros y 1 sola tarea por pantalla.',
      'Regla 2: Retroalimentación positiva inmediata que motive a volver a intentar.',
      'Regla 3: Enlace corto y rápido sin pedir registros ni contraseñas a los estudiantes.',
    ],
    caseTitle: 'Último llamado real: arrancamos hoy a las 3:00 PM (hora Perú)',
    caseShow: 'Banner oficial ($29 USD / S/ 100 Perú · Combo con grabaciones $79 USD / S/ 250).',
    casePoints: [
      'Recuerda: la grabación de los 3 intensivos queda disponible hasta el 16 de enero (7 días) y luego se cierra.',
    ],
    directSoftwareOffer: 'Llévate tus herramientas listas hoy: pizarra (S/ 149) o curso-funciones (S/ 67).',
    includeCombo: true,
  }),

  'Sáb 9 Ene-l3': buildStandardLive({
    key: 'Sáb 9 Ene-l3',
    date: 'Sáb 9 Ene',
    slotLabel: 'Live 3 · Noche',
    time: '8:30 – 9:20 PM',
    phaseTag: 'Día de Intensivo',
    targetWorkshop: 'Mentoría Grupal',
    headline: 'Muestra de Web Apps creadas hoy por docentes + Q&A final y cierre de cupos Mentoría Grupal de Enero',
    adsValueObjective:
      'Celebrar los proyectos reales construidos en los 3 intensivos, responder preguntas del público y cerrar los últimos cupos de la Mentoría Grupal de 1 mes.',
    screenAssets: ['Enlaces/capturas de proyectos creados por asistentes', 'Tabla de los 3 niveles de Mentoría Grupal (1 mes)'],
    openingHook:
      '«Hace 3 días muchos docentes pensaban que crear sus propios materiales con IA, su marca y su propia Web App educativa era imposible. Mira lo que terminaron publicando hoy mismo.»',
    commonMistake: [
      'Aprender un día, emocionarse y luego volver a la rutina manual por falta de acompañamiento durante el primer mes.',
      'Dejar pasar el descuento exclusivo para asistentes de los talleres (crédito 100% de lo pagado).',
      'Esperar a marzo cuando ya estés ahogado en clases en vez de dejar todo listo en enero.',
    ],
    teachingTitle: 'Hoja de Ruta de 30 Días para Dominar tu Ecosistema Educativo con IA',
    teachingShow: 'Mapa de las 4 semanas de la Mentoría Grupal (Semana 1 bases → Semana 2 herramientas → Semana 3 marca/embudo → Semana 4 publicación).',
    teachingPoints: [
      'Cómo consolidar en 4 semanas el hábito de crear tus propias herramientas educativas sin depender de nadie.',
      'Recorrido por los 3 niveles: Implementador ($297 / S/ 1,000), Acelerador Pro ($547 / S/ 1,800) y VIP ($897 / S/ 3,000).',
      'Crédito del 100% de lo pagado en los talleres + facilidad en 2 cuotas (50% hoy, 50% semana 2).',
    ],
    caseTitle: 'Últimos cupos de Enero (máx. 10 grupales / 3 VIP) + Aviso de Grabaciones (hasta 16 Ene)',
    caseShow: 'Canales separados: Yape (+51) 926 513 005 (Juan Cabello) + WhatsApp (+51) 940 713 709.',
    casePoints: [
      'Responde en vivo las últimas preguntas sobre la Mentoría Grupal y los accesos de 7 días.',
      'Agradece a toda la comunidad y despide la semana de lanzamiento con energía alta.',
    ],
    directSoftwareOffer: 'También puedes solicitar implementación directa de cualquiera de las 79 herramientas del catálogo por WhatsApp.',
    includeCombo: true,
  }),
};
