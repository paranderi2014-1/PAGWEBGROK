/**
 * Metadatos por ruta (SEO técnico, PROMPT MAESTRO 2/2 §10).
 *
 * Nota de plataforma: el inyector PWA del entorno reescribe las etiquetas
 * `og:*` y `twitter:*` en cada respuesta, por eso no se declaran aquí; sí se
 * declaran título, descripción, canonical y datos estructurados.
 */

const env = (import.meta.env ?? {}) as Record<string, string | undefined>;

/** Origen público del sitio. Sin `VITE_SITE_URL` no se emite canonical. */
export const SITE_URL = (env.VITE_SITE_URL ?? "").trim().replace(/\/+$/, "");

export function absoluteUrl(path: string): string | undefined {
  if (!SITE_URL) return undefined;
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
};

export function pageHead({ title, description, path, noindex }: PageMetaInput) {
  const canonical = absoluteUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(noindex ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    ],
    links: canonical ? [{ rel: "canonical", href: canonical }] : [],
  };
}

/** Organización + sitio, para la portada. */
export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LexIA Paraguay",
  alternateName: "LXS LegalTech Paraguay",
  description:
    "Ecosistema LegalTech paraguayo con doce aplicaciones para la operación jurídica y la infraestructura empresarial del derecho.",
  areaServed: "PY",
  knowsLanguage: "es-PY",
  address: { "@type": "PostalAddress", addressCountry: "PY", addressLocality: "Asunción" },
};

export function appJsonLd(input: {
  name: string;
  description: string;
  path: string;
  category: string;
}) {
  const url = absoluteUrl(input.path);
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: input.name,
    description: input.description,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: input.category,
    operatingSystem: "Web",
    inLanguage: "es-PY",
    ...(url ? { url } : {}),
    publisher: { "@type": "Organization", name: "LexIA Paraguay" },
  };
}
