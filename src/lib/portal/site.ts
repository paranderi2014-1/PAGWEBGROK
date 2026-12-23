/**
 * Contenido institucional del portal LexIA Paraguay.
 *
 * Todo dato aquí es verificable o está explícitamente marcado como pendiente.
 * No se inventan dominios, correos, teléfonos, precios ni certificaciones
 * (PROMPT MAESTRO 1/2 §1.9 y 2/2 §8, §14).
 */

export const BRAND = {
  name: "LexIA Paraguay",
  legalName: "ecosistema LXS · LegalTech Paraguay",
  claim: "Inteligencia jurídica para la República del Paraguay",
  description:
    "Portal institucional del ecosistema LegalTech paraguayo: doce aplicaciones para la operación jurídica y la infraestructura empresarial del derecho, con criterio humano en cada resultado.",
  city: "Asunción, República del Paraguay",
  founded: "2026",
} as const;

export type NavItem = { to: string; label: string };

export const NAV: NavItem[] = [
  { to: "/plataforma", label: "Plataforma" },
  { to: "/apps", label: "Aplicaciones" },
  { to: "/criterio", label: "Criterio" },
  { to: "/marco-legal", label: "Marco legal" },
  { to: "/planes", label: "Planes" },
  { to: "/contacto", label: "Contacto" },
];

export const DIFFERENTIATORS = [
  {
    n: "01",
    title: "Criterio humano al final",
    text: "Ningún resultado del ecosistema se presenta como definitivo. La revisión profesional es parte del flujo, no una advertencia al pie.",
  },
  {
    n: "02",
    title: "Fuente antes que respuesta",
    text: "Las referencias normativas y jurisprudenciales se muestran con su procedencia para que puedan contrastarse en la fuente oficial.",
  },
  {
    n: "03",
    title: "Privacidad por defecto",
    text: "Los expedientes y documentos del estudio son privados por defecto. El contenido institucional es público; el trabajo profesional, no.",
  },
  {
    n: "04",
    title: "Arquitectura modular",
    text: "Doce productos independientes sobre una base común. Se adopta lo que el estudio necesita, sin migrar toda la operación de una vez.",
  },
];

export const TECHNOLOGY = [
  {
    title: "Recuperación documental",
    text: "Las consultas se resuelven recuperando documentos y referencias antes de redactar, para que la respuesta pueda rastrearse hasta su fuente.",
  },
  {
    title: "Modelos de lenguaje con contención",
    text: "La generación se limita al material recuperado y se marca cuando el resultado es orientativo. La IA no dictamina ni sustituye asesoramiento profesional.",
  },
  {
    title: "Trazabilidad de la operación",
    text: "Cada actuación relevante deja registro: quién consultó, qué documento se usó y qué decisión se tomó sobre el resultado.",
  },
];

export const TRUST = [
  {
    title: "Acceso público sin registro",
    text: "La información institucional, el catálogo y las fichas de producto se consultan sin iniciar sesión. El acceso es una acción secundaria del encabezado.",
  },
  {
    title: "Un solo proveedor de identidad",
    text: "El portal autentica con Firebase Authentication (correo y contraseña, y Google). No hay usuarios ficticios ni sesiones simuladas en la operación real.",
  },
  {
    title: "Sin promesas no verificadas",
    text: "No se publican certificaciones, alianzas ni capacidades que no estén implementadas. Los estados de cada producto indican su situación real.",
  },
];

export type Plan = {
  name: string;
  modality: string;
  summary: string;
  includes: string[];
  note?: string;
  featured?: boolean;
};

/**
 * Modalidades comerciales aprobadas en el brief (§8). No se publican precios:
 * el brief prohíbe inventarlos. La contratación se canaliza por el formulario
 * de demostración hasta que exista un flujo de pago real.
 */
export const PLANS: Plan[] = [
  {
    name: "Profesional",
    modality: "Mensual",
    summary: "Para el abogado independiente que necesita investigación y redacción asistida.",
    includes: [
      "Acceso a Corporate Gold y Royal Purple Tech",
      "Consultas con referencia a la fuente",
      "Soporte por correo en horario laboral",
    ],
    note: "Precio a definir con el equipo comercial.",
  },
  {
    name: "Estudio",
    modality: "Mensual o anual",
    summary: "Para estudios con varios profesionales y volumen de expedientes.",
    includes: [
      "Expedientes, contratos y CRM jurídico",
      "Usuarios por estudio y roles",
      "Tablero ejecutivo de carga y plazos",
      "Acompañamiento de implementación",
    ],
    featured: true,
    note: "Prueba de 7 días prevista para esta modalidad, sujeta a alta y términos.",
  },
  {
    name: "Institución",
    modality: "Anual",
    summary: "Para empresas e instituciones que requieren infraestructura jurídica completa.",
    includes: [
      "Compliance, litigios y flujos de aprobación",
      "Identidad y confianza digital",
      "Revisión de arquitectura y despliegue",
      "Acuerdo de nivel de servicio",
    ],
    note: "Alcance y condiciones se definen por contrato.",
  },
];

export const PAYMENT_MODALITIES = [
  "Contratación mensual o anual",
  "Prueba gratuita de 7 días (prevista)",
  "Tarjetas de crédito y débito",
  "Transferencia bancaria",
  "QR y billeteras electrónicas",
];

export const PAYMENT_STATUS =
  "La pasarela de pagos todavía no está integrada. Ninguna contratación se cobra desde este portal: las solicitudes se registran y el equipo comercial coordina la modalidad.";

export const FAQ = [
  {
    q: "¿Necesito iniciar sesión para recorrer el portal?",
    a: "No. La portada, el catálogo, las doce fichas de producto y las páginas institucionales son públicas. El acceso es una acción secundaria del encabezado y sólo es necesario para las áreas privadas.",
  },
  {
    q: "¿Las doce aplicaciones ya están disponibles?",
    a: "Cada ficha indica su estado real: disponible, demostración, en desarrollo o próximamente. Publicamos el estado tal como está para que la decisión comercial se tome con información cierta.",
  },
  {
    q: "¿La inteligencia artificial reemplaza al abogado?",
    a: "No. El ecosistema asiste investigación, redacción y gestión. Cada resultado es orientativo y requiere revisión profesional: no constituye asesoramiento jurídico ni dictamen.",
  },
  {
    q: "¿De dónde provienen las referencias jurídicas?",
    a: "El diseño del ecosistema prioriza fuentes oficiales paraguayas —BACN, Corte Suprema de Justicia, Poder Judicial y Gaceta Oficial— y conserva la procedencia de cada referencia. La disponibilidad de cada corpus se informa en la ficha del producto que lo utiliza.",
  },
  {
    q: "¿Cómo se contrata?",
    a: "A través del formulario de demostración o de contacto. La pasarela de pagos aún no está integrada: no se cobra nada desde el portal y el equipo comercial coordina la modalidad mensual o anual.",
  },
  {
    q: "¿Qué pasa con los datos de mi estudio?",
    a: "El contenido de trabajo es privado por defecto y sólo se comparte cuando el estudio lo decide. Las solicitudes enviadas por los formularios se registran para su seguimiento comercial y se tratan según la política de privacidad.",
  },
];

export const CONTACT = {
  /** No hay correo ni teléfono oficial configurado todavía (no se inventan). */
  email: null as string | null,
  phone: null as string | null,
  address: "Asunción, República del Paraguay",
  channelNote:
    "El canal oficial de contacto es el formulario de este portal. El correo y el teléfono institucionales quedan pendientes de configuración por la dirección.",
};

export const LEGAL_NOTICE =
  "LexIA Paraguay es un portal informativo del ecosistema LXS. El contenido de este sitio no constituye asesoramiento jurídico ni sustituye la consulta profesional. Las referencias normativas citadas deben verificarse en la fuente oficial.";
