export type LxsStatus =
  | "Disponible"
  | "En desarrollo"
  | "Próximamente"
  | "Beta privada"
  | "En mantenimiento";

export type LxsTone =
  | "gold"
  | "navy"
  | "black"
  | "platinum"
  | "purple"
  | "copper"
  | "veridian"
  | "bordeaux"
  | "atlantis"
  | "kinetic"
  | "maison"
  | "aegis";

export interface LxsApp {
  slug: string;
  number: string;
  name: string;
  category: string;
  generation: 1 | 2;
  tone: LxsTone;
  status: LxsStatus;
  tagline: string;
  description: string;
  features: string[];
  palette: { name: string; hex: string }[];
  typography: string;
  interfaceConcept: string;
}

export const LXS_STATUSES: LxsStatus[] = [
  "Disponible",
  "En desarrollo",
  "Próximamente",
  "Beta privada",
  "En mantenimiento",
];

export const LXS_APPS: LxsApp[] = [
  {
    slug: "corporate-gold",
    number: "01",
    name: "Corporate Gold",
    category: "Inteligencia Artificial Jurídica",
    generation: 1,
    tone: "gold",
    status: "En desarrollo",
    tagline: "Lujo institucional, inteligencia jurídica, elegancia y autoridad.",
    description:
      "Asistente jurídico inteligente para la investigación, la interpretación normativa y el análisis documental, con una estética de lujo institucional pensada para el ejercicio profesional de alto nivel.",
    features: [
      "Asistente jurídico inteligente",
      "Investigación jurídica",
      "Consulta de legislación",
      "Búsqueda de jurisprudencia",
      "Interpretación normativa",
      "Análisis documental",
      "Redacción jurídica asistida",
      "Análisis de casos",
      "Recuperación documental",
    ],
    palette: [
      { name: "Negro", hex: "#050505" },
      { name: "Dorado", hex: "#D4AF37" },
      { name: "Blanco", hex: "#FFFFFF" },
    ],
    typography: "Serif editorial de alto contraste + sans funcional.",
    interfaceConcept: "Lujo institucional: jerarquía serena y precisión documental.",
  },
  {
    slug: "navy-executive",
    number: "02",
    name: "Navy Executive",
    category: "Gestión de Expedientes",
    generation: 1,
    tone: "navy",
    status: "En desarrollo",
    tagline: "Ejecutiva, corporativa y orientada a la gestión profesional.",
    description:
      "Gestión integral de expedientes y causas: control de plazos, organización de actuaciones y administración documental para estudios jurídicos y departamentos legales.",
    features: [
      "Gestión de expedientes jurídicos",
      "Seguimiento de causas",
      "Control de plazos",
      "Organización de actuaciones",
      "Administración de documentación",
      "Seguimiento de procesos",
    ],
    palette: [
      { name: "Navy", hex: "#0B1F3A" },
      { name: "Azul", hex: "#4D8EFF" },
    ],
    typography: "Sans corporativa de alta legibilidad.",
    interfaceConcept: "Panel ejecutivo con foco en plazos y estado procesal.",
  },
  {
    slug: "midnight-black",
    number: "03",
    name: "Midnight Black",
    category: "Contratos Inteligentes",
    generation: 1,
    tone: "black",
    status: "En desarrollo",
    tagline: "Tecnológica, sofisticada y minimalista.",
    description:
      "Creación y gestión contractual con automatización documental, revisión de cláusulas y control de vencimientos en un entorno tecnológico y minimalista.",
    features: [
      "Creación de contratos",
      "Automatización documental",
      "Gestión contractual",
      "Revisión de cláusulas",
      "Seguimiento de obligaciones",
      "Control de vencimientos",
    ],
    palette: [
      { name: "Negro", hex: "#000000" },
      { name: "Carbón", hex: "#111827" },
      { name: "Azul", hex: "#2563EB" },
    ],
    typography: "Sans geométrica de precisión.",
    interfaceConcept: "Editor contractual con cláusulas versionadas.",
  },
  {
    slug: "platinum-white",
    number: "04",
    name: "Platinum White",
    category: "CRM Jurídico",
    generation: 1,
    tone: "platinum",
    status: "En desarrollo",
    tagline: "Minimalismo ejecutivo, claridad y precisión.",
    description:
      "Administración de clientes y relaciones comerciales del estudio: oportunidades, contactos, historial de interacciones y organización de la actividad profesional.",
    features: [
      "Administración de clientes",
      "Relaciones comerciales",
      "Seguimiento de oportunidades",
      "Gestión de contactos",
      "Historial de interacciones",
      "Organización de actividades profesionales",
    ],
    palette: [
      { name: "Blanco", hex: "#FFFFFF" },
      { name: "Plata", hex: "#C0C0C0" },
      { name: "Negro", hex: "#000000" },
    ],
    typography: "Sans neutra de alta claridad.",
    interfaceConcept: "Minimalismo ejecutivo, ficha de cliente como centro.",
  },
  {
    slug: "royal-purple-tech",
    number: "05",
    name: "Royal Purple Tech",
    category: "Inteligencia Artificial Generativa",
    generation: 1,
    tone: "purple",
    status: "En desarrollo",
    tagline: "Innovación, creatividad y tecnología avanzada.",
    description:
      "Generación de contenido y automatización inteligente: procesamiento de información, generación de documentos y herramientas de IA especializadas para el trabajo jurídico.",
    features: [
      "Generación de contenido",
      "Asistencia creativa",
      "Automatización inteligente",
      "Procesamiento de información",
      "Generación de documentos",
      "Herramientas de IA especializadas",
    ],
    palette: [
      { name: "Púrpura", hex: "#2D1B69" },
      { name: "Violeta", hex: "#6246EA" },
      { name: "Lavanda", hex: "#9F7AEA" },
    ],
    typography: "Sans tecnológica con acentos de color.",
    interfaceConcept: "Laboratorio generativo con plantillas vivas.",
  },
  {
    slug: "black-copper",
    number: "06",
    name: "Black & Copper",
    category: "Dashboard Ejecutivo · Business Intelligence",
    generation: 1,
    tone: "copper",
    status: "En desarrollo",
    tagline: "Ejecutiva, analítica y de alta dirección.",
    description:
      "Indicadores de gestión, analítica empresarial e informes ejecutivos para la dirección del estudio o del departamento jurídico.",
    features: [
      "Indicadores de gestión",
      "Estadísticas",
      "Analítica empresarial",
      "Informes ejecutivos",
      "Métricas de productividad",
      "Visualización de datos",
    ],
    palette: [
      { name: "Negro", hex: "#0F0F0F" },
      { name: "Cobre", hex: "#B87333" },
      { name: "Blanco", hex: "#FFFFFF" },
    ],
    typography: "Sans de datos + cifras tabulares.",
    interfaceConcept: "Sala de dirección: tablero sobrio de alta gerencia.",
  },
  {
    slug: "veridian",
    number: "07",
    name: "Veridian",
    category: "Compliance & Risk Intelligence",
    generation: 2,
    tone: "veridian",
    status: "Próximamente",
    tagline: "Verde profundo, esmeralda y marfil.",
    description:
      "Cumplimiento y evaluación de riesgos: control normativo, monitoreo de obligaciones, auditoría y gestión de alertas en un command center sin barra lateral tradicional.",
    features: [
      "Gestión de cumplimiento",
      "Evaluación de riesgos",
      "Control normativo",
      "Monitoreo de obligaciones",
      "Auditoría de cumplimiento",
      "Gestión de alertas",
    ],
    palette: [
      { name: "Verde profundo", hex: "#112B22" },
      { name: "Esmeralda", hex: "#1F7A5C" },
      { name: "Musgo", hex: "#4B8F76" },
      { name: "Marfil", hex: "#F6F3EA" },
      { name: "Carbón", hex: "#151A17" },
    ],
    typography: "Inter Tight + IBM Plex Sans.",
    interfaceConcept: "Command Center, sin sidebar tradicional.",
  },
  {
    slug: "bordeaux",
    number: "08",
    name: "Bordeaux",
    category: "Litigation & Evidence Management",
    generation: 2,
    tone: "bordeaux",
    status: "Próximamente",
    tagline: "Bordeaux noir, merlot y rosa polvo.",
    description:
      "Gestión de litigios y evidencias: organización de expedientes judiciales, seguimiento procesal y preparación de la estrategia procesal en un tablero de caso.",
    features: [
      "Gestión de litigios",
      "Administración de pruebas",
      "Organización de expedientes judiciales",
      "Seguimiento procesal",
      "Gestión de evidencias",
      "Preparación de estrategias procesales",
    ],
    palette: [
      { name: "Bordeaux Noir", hex: "#3B1621" },
      { name: "Merlot", hex: "#68293D" },
      { name: "Dust Rose", hex: "#B9838E" },
      { name: "Parchment", hex: "#F6EFE7" },
      { name: "Carbon Ink", hex: "#221E22" },
    ],
    typography: "Canela + Inter.",
    interfaceConcept: "Canvas / Case Board.",
  },
  {
    slug: "atlantis",
    number: "09",
    name: "Atlantis",
    category: "Notarial & Registry Management",
    generation: 2,
    tone: "atlantis",
    status: "Próximamente",
    tagline: "Ocean deep, turquesa y sea glass.",
    description:
      "Gestión notarial y registral: escrituras, instrumentos públicos, seguimiento de trámites y control documental con distribución horizontal y búsqueda universal.",
    features: [
      "Gestión notarial",
      "Administración de escrituras",
      "Gestión registral",
      "Organización de instrumentos públicos",
      "Seguimiento de trámites",
      "Control documental",
    ],
    palette: [
      { name: "Ocean Deep", hex: "#0D3B4A" },
      { name: "Turquoise", hex: "#23978E" },
      { name: "Sea Glass", hex: "#7ECABF" },
      { name: "Salt White", hex: "#F8FCFB" },
      { name: "Slate Blue", hex: "#27424A" },
    ],
    typography: "Manrope + IBM Plex Sans.",
    interfaceConcept: "Distribución horizontal y búsqueda universal.",
  },
  {
    slug: "kinetic",
    number: "10",
    name: "Kinetic",
    category: "Legal Workflow Automation",
    generation: 2,
    tone: "kinetic",
    status: "Próximamente",
    tagline: "Grafito, cian eléctrico y hielo.",
    description:
      "Automatización de procesos jurídicos: flujos de trabajo, tareas, reglas automatizadas y seguimiento de operaciones en un espacio de trabajo visual infinito.",
    features: [
      "Automatización de procesos jurídicos",
      "Flujos de trabajo",
      "Tareas y actividades",
      "Reglas automatizadas",
      "Integración de procesos",
      "Seguimiento de operaciones",
    ],
    palette: [
      { name: "Dark Graphite", hex: "#10151D" },
      { name: "Electric Cyan", hex: "#49D7F2" },
      { name: "Ice Blue", hex: "#CFEFFF" },
      { name: "Titanium", hex: "#5F7082" },
      { name: "Black", hex: "#080C12" },
    ],
    typography: "Geist + Inter.",
    interfaceConcept: "Espacio de trabajo visual infinito.",
  },
  {
    slug: "maison",
    number: "11",
    name: "Maison",
    category: "Client Experience & Collaboration",
    generation: 2,
    tone: "maison",
    status: "Próximamente",
    tagline: "Marfil cálido, champagne y bronce.",
    description:
      "Experiencia del cliente y colaboración: portales de clientes, comunicación profesional, seguimiento de solicitudes e intercambio documental con diseño editorial.",
    features: [
      "Experiencia del cliente",
      "Comunicación profesional",
      "Colaboración entre equipos",
      "Portales de clientes",
      "Seguimiento de solicitudes",
      "Intercambio documental",
    ],
    palette: [
      { name: "Warm Ivory", hex: "#F5F1EA" },
      { name: "Champagne", hex: "#DCC9A9" },
      { name: "Bronze", hex: "#B3875A" },
      { name: "Walnut", hex: "#5B4534" },
      { name: "Deep Coffee", hex: "#33251A" },
    ],
    typography: "Cormorant Garamond + Inter.",
    interfaceConcept: "Diseño editorial, sin sidebar tradicional.",
  },
  {
    slug: "aegis",
    number: "12",
    name: "Aegis",
    category: "Digital Identity & Trust Infrastructure",
    generation: 2,
    tone: "aegis",
    status: "Próximamente",
    tagline: "Índigo nocturno, acero y plata brumosa.",
    description:
      "Identidad digital y confianza: seguridad de acceso, administración de credenciales, control de permisos y trazabilidad para todo el ecosistema LXS.",
    features: [
      "Identidad digital",
      "Seguridad de acceso",
      "Gestión de confianza",
      "Administración de credenciales",
      "Control de permisos",
      "Infraestructura de identidad",
      "Seguridad y trazabilidad",
    ],
    palette: [
      { name: "Midnight Indigo", hex: "#1C1D33" },
      { name: "Steel Blue", hex: "#546C91" },
      { name: "Silver Mist", hex: "#CBD1DD" },
      { name: "Lavender Gray", hex: "#AFA7CC" },
      { name: "Glacier White", hex: "#F7F8FB" },
    ],
    typography: "Söhne + IBM Plex Sans.",
    interfaceConcept: "Security Operations Center.",
  },
];

export function getApp(slug: string): LxsApp | undefined {
  return LXS_APPS.find((app) => app.slug === slug);
}

export function getAppName(slug: string): string {
  return getApp(slug)?.name ?? slug;
}

export const LXS_GENERATIONS = [
  {
    label: "Generación 1",
    range: "01 — 06",
    description:
      "Fundaciones del ecosistema: inteligencia jurídica, expedientes, contratos, CRM, IA generativa y business intelligence.",
  },
  {
    label: "Generación 2",
    range: "07 — 12",
    description:
      "Especialización avanzada: compliance, litigios, notarial, automatización de flujos, experiencia de cliente e identidad digital.",
  },
] as const;

export const LXS_SEGMENTS = [
  {
    slug: "abogados",
    name: "Abogados independientes",
    problem: "Tiempo consumido por tareas repetitivas, investigación y control de plazos.",
    apps: ["Corporate Gold", "Navy Executive", "Kinetic"],
    benefits: [
      "Investigación y redacción asistidas",
      "Control de plazos y actuaciones",
      "Automatización de tareas repetitivas",
    ],
  },
  {
    slug: "estudios",
    name: "Estudios jurídicos",
    problem: "Coordinación de equipos, expedientes y documentación dispersa.",
    apps: ["Navy Executive", "Platinum White", "Maison"],
    benefits: [
      "Expedientes centralizados por equipo",
      "Relación con clientes ordenada",
      "Colaboración documental trazable",
    ],
  },
  {
    slug: "firmas",
    name: "Firmas profesionales",
    problem: "Necesidad de estándares, plantillas y control de calidad contractual.",
    apps: ["Midnight Black", "Corporate Gold", "Black & Copper"],
    benefits: [
      "Contratos con cláusulas revisadas",
      "Indicadores de gestión del estudio",
      "Criterio jurídico consistente",
    ],
  },
  {
    slug: "departamentos",
    name: "Departamentos jurídicos empresariales",
    problem: "Volumen contractual, vencimientos y exposición a riesgos normativos.",
    apps: ["Midnight Black", "Veridian", "Aegis"],
    benefits: [
      "Control de obligaciones y vencimientos",
      "Monitoreo de cumplimiento",
      "Permisos y trazabilidad de accesos",
    ],
  },
  {
    slug: "empresas",
    name: "Empresas",
    problem: "Procesos legales sin visibilidad para la dirección y las áreas operativas.",
    apps: ["Black & Copper", "Kinetic", "Maison"],
    benefits: [
      "Indicadores ejecutivos del área legal",
      "Flujos de aprobación automatizados",
      "Portal de seguimiento para clientes internos",
    ],
  },
  {
    slug: "instituciones",
    name: "Organizaciones e instituciones",
    problem: "Trazabilidad, auditoría y gestión documental de alto volumen.",
    apps: ["Atlantis", "Bordeaux", "Aegis"],
    benefits: [
      "Instrumentos públicos organizados",
      "Evidencias y expedientes auditables",
      "Identidad y permisos verificables",
    ],
  },
] as const;

export const LXS_PLANS = [
  {
    id: "individual",
    name: "Individual",
    audience: "Profesional independiente",
    description:
      "Para el abogado o escribano que trabaja solo y necesita criterio asistido, expedientes y documentación en un mismo lugar.",
    highlights: [
      "Una cuenta central LXS",
      "Acceso a las aplicaciones habilitadas",
      "Prueba gratuita de 7 días",
      "Soporte por correo",
    ],
    featured: false,
  },
  {
    id: "estudios",
    name: "Estudios jurídicos",
    audience: "Equipos de 3 a 20 profesionales",
    description:
      "Para estudios que coordinan expedientes, clientes y documentación entre varios profesionales y necesitan estándares comunes.",
    highlights: [
      "Cuentas para todo el equipo",
      "Gestión centralizada de usuarios",
      "Expedientes y documentación compartida",
      "Prueba gratuita de 7 días",
      "Acompañamiento de implementación",
    ],
    featured: true,
  },
  {
    id: "corporativo",
    name: "Corporativo",
    audience: "Empresas e instituciones",
    description:
      "Para departamentos jurídicos y organizaciones con requisitos de cumplimiento, auditoría y control de accesos.",
    highlights: [
      "Organizaciones y roles administrativos",
      "Control de permisos y trazabilidad",
      "Módulos de compliance y evidencia",
      "Prueba gratuita de 7 días",
      "Plan de incorporación por etapas",
    ],
    featured: false,
  },
] as const;

export const LXS_PAYMENT_METHODS = [
  "Tarjetas de crédito",
  "Tarjetas de débito",
  "Transferencias bancarias",
  "QR",
  "Billeteras electrónicas",
] as const;

export const LXS_SUBSCRIPTION_STATES = [
  "Prueba gratuita",
  "Activa",
  "Pendiente de pago",
  "Vencida",
  "Cancelada",
  "Suspendida",
] as const;

export const LXS_SEGMENT_NAMES = LXS_SEGMENTS.map((segment) => segment.name);
