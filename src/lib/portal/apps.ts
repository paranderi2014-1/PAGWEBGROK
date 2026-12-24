/**
 * Catálogo público del ecosistema LXS — LexIA Paraguay.
 *
 * Las doce aplicaciones son productos independientes. Este archivo es la única
 * fuente de verdad del portal: catálogo, fichas, navegación y datos
 * estructurados se generan desde aquí.
 *
 * Reglas de honestidad (PROMPT MAESTRO 2/2, §4 y §14):
 * - `url` sólo se completa con una URL real y verificada. Hoy no existe ninguna:
 *   por eso todas las fichas usan CTA de información/demostración.
 * - `status` refleja la evidencia disponible en este repositorio, no una
 *   intención comercial.
 */

export type AppStatus = "disponible" | "demostracion" | "en-desarrollo" | "proximamente";

export type AppEntry = {
  /** Número de pilar 01–12. */
  n: number;
  slug: string;
  generation: 1 | 2;
  name: string;
  role: string;
  tagline: string;
  /** Problema jurídico/operativo que resuelve. */
  problem: string;
  /** Descripción funcional, sin prometer lo que no está implementado. */
  description: string;
  features: string[];
  audience: string[];
  benefits: string[];
  status: AppStatus;
  /** Evidencia o aclaración del estado real. */
  statusNote: string;
  /** Color de marca del producto (regla, numeral, sello). */
  accent: string;
  /** Color legible para texto sobre pergamino. */
  ink: string;
  /** Monograma de identidad. */
  glyph: string;
  /** URL real del producto, sólo si está verificada. */
  url?: string;
};

export const STATUS_LABEL: Record<AppStatus, string> = {
  disponible: "Disponible",
  demostracion: "Demostración",
  "en-desarrollo": "En desarrollo",
  proximamente: "Próximamente",
};

export const GENERATION_LABEL: Record<1 | 2, string> = {
  1: "Generación I — Operación jurídica diaria",
  2: "Generación II — Infraestructura empresarial jurídica",
};

export const APPS: AppEntry[] = [
  {
    n: 1,
    slug: "corporate-gold",
    generation: 1,
    name: "Corporate Gold",
    role: "IA Jurídica",
    tagline: "Investigación y redacción jurídica con fuentes citadas.",
    problem:
      "La investigación jurídica depende de búsquedas dispersas entre boletines, digestos y jurisprudencia, y el borrador se redacta después, en otro programa.",
    description:
      "Asistente de investigación y redacción para la práctica profesional: interpreta la consulta, recupera referencias normativas y jurisprudenciales y devuelve un borrador con la fuente a la vista para revisión del abogado.",
    features: [
      "Consulta en lenguaje natural sobre normativa y jurisprudencia",
      "Respuestas con referencia a la fuente consultada",
      "Borradores de escritos y memorandos editables",
      "Aviso explícito de revisión humana en cada resultado",
    ],
    audience: ["Abogados litigantes", "Estudios jurídicos", "Asesoría legal corporativa"],
    benefits: [
      "Menos tiempo en búsqueda documental",
      "Trazabilidad de la referencia citada",
      "El criterio profesional sigue siendo el que decide",
    ],
    status: "demostracion",
    statusNote:
      "La consulta asistida de este portal ejecuta una demostración sobre fuentes citadas. El producto completo se entrega en acceso privado.",
    accent: "#B08D3F",
    ink: "#7A5F1F",
    glyph: "CG",
  },
  {
    n: 2,
    slug: "navy-executive",
    generation: 1,
    name: "Navy Executive",
    role: "Gestión de Expedientes",
    tagline: "Procesos, plazos y actividad jurídica en una sola mesa.",
    problem:
      "Los expedientes viven repartidos entre papel, planillas y mensajes; los plazos se controlan a mano y el estado real del proceso no está en ningún lado.",
    description:
      "Mesa de trabajo para el seguimiento de expedientes judiciales y administrativos: estado procesal, hitos, tareas, vencimientos y responsable asignado, con historial de actividad.",
    features: [
      "Ficha de expediente con carátula, sede y materia",
      "Hitos procesales y tareas con responsable",
      "Control de vencimientos y alertas de plazo",
      "Historial de actuaciones por expediente",
    ],
    audience: ["Estudios con volumen de litigios", "Departamentos legales", "Procuración"],
    benefits: [
      "Un solo lugar para el estado del proceso",
      "Menos vencimientos perdidos por planilla manual",
      "Traspaso ordenado entre integrantes del estudio",
    ],
    status: "en-desarrollo",
    statusNote:
      "El modelo de expediente y su seguimiento están definidos; la conexión con organismos judiciales no está habilitada.",
    accent: "#1F3A5F",
    ink: "#1F3A5F",
    glyph: "NE",
  },
  {
    n: 3,
    slug: "midnight-black",
    generation: 1,
    name: "Midnight Black",
    role: "Contratos Inteligentes",
    tagline: "Ciclo contractual completo, de la minuta a la firma.",
    problem:
      "Las versiones de un contrato circulan por correo, las observaciones se pierden y nadie sabe con certeza qué cláusula quedó vigente.",
    description:
      "Gestión del ciclo contractual: minuta, versiones sucesivas, observaciones, marcado de cláusulas de riesgo y cierre del documento final con su historial.",
    features: [
      "Minutas y plantillas por tipo contractual",
      "Control de versiones con observaciones",
      "Marcado de cláusulas de riesgo para revisión",
      "Cierre del documento con historial de cambios",
    ],
    audience: ["Contratos corporativos", "Escribanías", "Compras y abastecimiento"],
    benefits: [
      "Una sola versión vigente por contrato",
      "Observaciones trazables por cláusula",
      "Menos riesgo de cláusulas contradictorias",
    ],
    status: "en-desarrollo",
    statusNote:
      "El flujo de versiones y marcado está en construcción; la firma electrónica no forma parte de esta etapa.",
    accent: "#16181C",
    ink: "#16181C",
    glyph: "MB",
  },
  {
    n: 4,
    slug: "platinum-white",
    generation: 1,
    name: "Platinum White",
    role: "CRM Jurídico",
    tagline: "Clientes, encargos y seguimiento con sobriedad de estudio.",
    problem:
      "El estudio no tiene memoria comercial: quién consultó, qué se presupuestó, qué quedó sin respuesta y qué cliente volvió.",
    description:
      "Relación con clientes y encargos: contactos, oportunidades, propuestas, comunicaciones y seguimiento del encargo, con la discreción que exige la profesión.",
    features: [
      "Ficha de cliente y contrapartes",
      "Oportunidades y propuestas enviadas",
      "Registro de comunicaciones por encargo",
      "Seguimiento de encargos activos y cerrados",
    ],
    audience: ["Socios y dirección", "Áreas de desarrollo de negocio", "Estudios boutique"],
    benefits: [
      "Historia comercial en un solo registro",
      "Ninguna propuesta queda sin seguimiento",
      "Contexto completo antes de cada reunión",
    ],
    status: "proximamente",
    statusNote:
      "Diseño funcional definido. No hay implementación publicada en este repositorio.",
    accent: "#8A8F98",
    ink: "#5E646B",
    glyph: "PW",
  },
  {
    n: 5,
    slug: "royal-purple-tech",
    generation: 1,
    name: "Royal Purple Tech",
    role: "IA Generativa",
    tagline: "Producción asistida de escritos, informes y síntesis.",
    problem:
      "La producción documental repetitiva consume horas que deberían dedicarse al análisis del caso.",
    description:
      "Generación asistida de documentos jurídicos y de gestión: escritos, informes, resúmenes de antecedentes y síntesis de documentación extensa, siempre con revisión profesional.",
    features: [
      "Redacción asistida por tipo de escrito",
      "Síntesis de documentación extensa",
      "Reescritura y ajuste de tono profesional",
      "Salida editable, nunca definitiva",
    ],
    audience: ["Litigantes", "Áreas de compliance", "Equipos de redacción contractual"],
    benefits: [
      "Menos tiempo en tareas repetitivas",
      "Estructura uniforme de los documentos del estudio",
      "El documento final siempre lo aprueba una persona",
    ],
    status: "en-desarrollo",
    statusNote:
      "La generación asistida está integrada en la demostración del portal como apoyo a la redacción; el producto independiente no está publicado.",
    accent: "#5B4BC4",
    ink: "#4A3CA8",
    glyph: "RP",
  },
  {
    n: 6,
    slug: "black-copper",
    generation: 1,
    name: "Black & Copper",
    role: "Dashboard Ejecutivo · BI",
    tagline: "Indicadores del estudio para decidir, no para decorar.",
    problem:
      "La dirección no tiene una lectura consolidada de carga de trabajo, plazos críticos y producción por área.",
    description:
      "Analítica ejecutiva del estudio: carga por profesional, estado de plazos, producción documental e indicadores de gestión, con lectura histórica.",
    features: [
      "Tablero de carga y capacidad por profesional",
      "Indicadores de plazos y riesgo operativo",
      "Producción por tipo de encargo",
      "Series históricas para comparación",
    ],
    audience: ["Dirección y socios", "Gerencia legal", "Administración del estudio"],
    benefits: [
      "Decisiones de asignación con datos",
      "Detección temprana de saturación",
      "Lectura ejecutiva en una sola pantalla",
    ],
    status: "demostracion",
    statusNote:
      "El portal incluye un tablero de demostración con datos ficticios rotulados como tales. No se conecta a datos reales del estudio.",
    accent: "#A45A2A",
    ink: "#8A4A20",
    glyph: "BC",
  },
  {
    n: 7,
    slug: "veridian",
    generation: 2,
    name: "Veridian",
    role: "Compliance & Risk Intelligence",
    tagline: "Control normativo y evaluación de riesgos con evidencia.",
    problem:
      "El cumplimiento se gestiona con matrices desactualizadas que nadie puede auditar cuando el regulador pregunta.",
    description:
      "Cumplimiento y riesgo: inventario normativo aplicable, evaluación de exposición, controles definidos y evidencia de seguimiento por período.",
    features: [
      "Inventario de obligaciones normativas",
      "Matriz de riesgo con criticidad",
      "Controles y responsables asignados",
      "Evidencia de seguimiento por período",
    ],
    audience: ["Compliance officers", "Bancos y financieras", "Grupos empresariales"],
    benefits: [
      "Exposición normativa visible",
      "Controles con responsable y evidencia",
      "Respuesta ordenada ante requerimientos",
    ],
    status: "proximamente",
    statusNote:
      "Producto de la segunda generación. Diseño definido, sin implementación publicada.",
    accent: "#1F5F4A",
    ink: "#1F5F4A",
    glyph: "VD",
  },
  {
    n: 8,
    slug: "bordeaux",
    generation: 2,
    name: "Bordeaux",
    role: "Litigation & Evidence Management",
    tagline: "Litigios y evidencia organizada para la audiencia.",
    problem:
      "La evidencia de un litigio complejo se acumula sin índice, sin cadena de custodia documental y sin relación con los hechos que sostiene.",
    description:
      "Gestión de litigios y evidencia: índice documental, relación entre prueba y hecho controvertido, cronología procesal y preparación de la audiencia.",
    features: [
      "Índice de evidencia por litigio",
      "Vinculación prueba–hecho controvertido",
      "Cronología procesal del caso",
      "Preparación de audiencia y carpetas de trabajo",
    ],
    audience: ["Litigios complejos", "Áreas penales y contencioso administrativo", "Peritos"],
    benefits: [
      "Prueba localizable en segundos",
      "Argumento sostenido en evidencia indexada",
      "Menos improvisación en audiencia",
    ],
    status: "en-desarrollo",
    statusNote:
      "Modelo de evidencia y cronología en construcción. La cadena de custodia formal requiere definición institucional.",
    accent: "#6E1F2E",
    ink: "#6E1F2E",
    glyph: "BX",
  },
  {
    n: 9,
    slug: "atlantis",
    generation: 2,
    name: "Atlantis",
    role: "Notarial & Registry Management",
    tagline: "Operación notarial y registral ordenada.",
    problem:
      "Escribanías y registros trabajan con libros, minutas y trámites que no se comunican entre sí ni dejan un rastro consultable.",
    description:
      "Gestión notarial y registral: minutas, escrituras, protocolo, trámites ante registros y seguimiento del estado de cada actuación.",
    features: [
      "Registro de minutas y escrituras",
      "Control de protocolo notarial",
      "Seguimiento de trámites registrales",
      "Estado y observaciones por actuación",
    ],
    audience: ["Escribanías", "Registros", "Departamentos inmobiliarios"],
    benefits: [
      "Protocolo consultable y ordenado",
      "Estado del trámite siempre visible",
      "Menos reprocesos por observaciones registrales",
    ],
    status: "proximamente",
    statusNote:
      "Producto de la segunda generación. Requiere validación con la práctica notarial antes de su publicación.",
    accent: "#1D6E7A",
    ink: "#1A6169",
    glyph: "AT",
  },
  {
    n: 10,
    slug: "kinetic",
    generation: 2,
    name: "Kinetic",
    role: "Legal Workflow Automation",
    tagline: "Flujos jurídicos con aprobaciones y trazabilidad.",
    problem:
      "Cada aprobación jurídica interna depende de un correo y de la memoria de quien la pidió; nadie sabe dónde está el pedido.",
    description:
      "Automatización de flujos legales: solicitudes, revisión, aprobación y notificación, con estado visible, plazos por etapa y registro de decisiones.",
    features: [
      "Diseño de flujos por tipo de solicitud",
      "Aprobaciones con registro de decisión",
      "Plazos por etapa y escalamiento",
      "Notificaciones y bitácora del flujo",
    ],
    audience: ["Departamentos legales internos", "Compras y contrataciones", "Grupos con múltiples sociedades"],
    benefits: [
      "Solicitudes sin pérdidas por correo",
      "Responsable y plazo en cada etapa",
      "Historial auditable de aprobaciones",
    ],
    status: "en-desarrollo",
    statusNote:
      "Motor de flujos en desarrollo. No hay automatizaciones publicadas en este repositorio.",
    accent: "#C05621",
    ink: "#A34718",
    glyph: "KN",
  },
  {
    n: 11,
    slug: "maison",
    generation: 2,
    name: "Maison",
    role: "Client Experience & Collaboration",
    tagline: "El cliente informado, el estudio en control.",
    problem:
      "El cliente pregunta por su caso y la respuesta depende de que alguien tenga tiempo de contarlo; la experiencia se vuelve opaca.",
    description:
      "Espacio de colaboración con el cliente: estado del encargo, documentos compartidos, solicitudes y comunicación ordenada en un solo canal.",
    features: [
      "Espacio por encargo con estado visible",
      "Documentos compartidos con permisos",
      "Solicitudes del cliente registradas",
      "Historial de comunicación",
    ],
    audience: ["Estudios con clientes corporativos", "Asesorías permanentes", "Escribanías"],
    benefits: [
      "Menos consultas de estado por teléfono",
      "Documentos en un solo lugar",
      "Percepción de orden y profesionalismo",
    ],
    status: "proximamente",
    statusNote:
      "Producto de la segunda generación. El modelo de permisos por cliente requiere revisión de privacidad antes de publicarse.",
    accent: "#7A5C6E",
    ink: "#6E5263",
    glyph: "MS",
  },
  {
    n: 12,
    slug: "aegis",
    generation: 2,
    name: "Aegis",
    role: "Digital Identity & Trust Infrastructure",
    tagline: "Identidad y confianza para actos jurídicos digitales.",
    problem:
      "Verificar quién firma, en qué calidad y con qué evidencia es todavía un proceso manual y difícil de auditar.",
    description:
      "Infraestructura de identidad y confianza: verificación de identidad, registro de consentimiento, evidencia de acto y trazabilidad para auditoría.",
    features: [
      "Verificación de identidad del interviniente",
      "Registro de consentimiento y evidencia",
      "Trazabilidad de cada acto digital",
      "Bitácora apta para auditoría",
    ],
    audience: ["Instituciones", "Escribanías digitales", "Plataformas con actos jurídicos"],
    benefits: [
      "Evidencia verificable por acto",
      "Menos disputas sobre identidad",
      "Base auditable para terceros",
    ],
    status: "proximamente",
    statusNote:
      "Infraestructura de confianza de la segunda generación. Su alcance depende de definiciones regulatorias y de un proveedor de identidad aprobado.",
    accent: "#2B3A67",
    ink: "#2B3A67",
    glyph: "AE",
  },
];

export const APP_COUNT = APPS.length;

export function getApp(slug: string): AppEntry | undefined {
  return APPS.find((app) => app.slug === slug);
}

/** Devuelve una URL de lanzamiento sólo para productos disponibles y HTTPS. */
export function getAppLaunchUrl(app: Pick<AppEntry, "status" | "url">): string | undefined {
  if (app.status !== "disponible" || !app.url) return undefined;
  try {
    const target = new URL(app.url);
    return target.protocol === "https:" && target.hostname ? target.toString() : undefined;
  } catch {
    return undefined;
  }
}

export function appsByGeneration(generation: 1 | 2): AppEntry[] {
  return APPS.filter((app) => app.generation === generation);
}

export function relatedApps(app: AppEntry, limit = 3): AppEntry[] {
  return APPS.filter((candidate) => candidate.slug !== app.slug)
    .sort((a, b) => {
      const sameGeneration = (entry: AppEntry) => (entry.generation === app.generation ? 0 : 1);
      return sameGeneration(a) - sameGeneration(b) || a.n - b.n;
    })
    .slice(0, limit);
}
