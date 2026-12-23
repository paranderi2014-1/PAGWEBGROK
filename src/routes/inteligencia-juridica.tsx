import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Scale } from "lucide-react";
import { SiteShell } from "@/components/site/site-shell";
import { CtaBand, PageHero, SectionHead } from "@/components/site/ui";

export const Route = createFileRoute("/inteligencia-juridica")({
  head: () => ({
    meta: [
      { title: "Inteligencia jurídica paraguaya · LXS · LexIA Paraguay" },
      {
        name: "description",
        content:
          "Capacidades de inteligencia jurídica del ecosistema LXS: legislación, jurisprudencia, documentación, recuperación documental, análisis e interpretación normativa para el Paraguay.",
      },
    ],
  }),
  component: InteligenciaPage,
});

const CAPABILITIES = [
  {
    title: "Legislación paraguaya",
    text: "Consulta y referencia de normativa nacional, con la advertencia de verificación en la fuente oficial.",
  },
  {
    title: "Jurisprudencia",
    text: "Búsqueda y análisis de precedentes, orientada a la práctica procesal paraguaya.",
  },
  {
    title: "Normativa nacional",
    text: "Lectura asistida de normas y su relación con el caso concreto.",
  },
  {
    title: "Documentación jurídica",
    text: "Organización de escritos, contratos, dictámenes y antecedentes del estudio.",
  },
  {
    title: "Recuperación documental",
    text: "Localización de documentos y pasajes relevantes dentro del archivo profesional.",
  },
  {
    title: "Investigación asistida por IA",
    text: "Exploración guiada de fuentes y construcción de líneas de investigación.",
  },
  {
    title: "Análisis de documentos",
    text: "Extracción de cláusulas, obligaciones, plazos y puntos de atención.",
  },
  {
    title: "Interpretación normativa",
    text: "Apoyo en la lectura sistemática de la norma, siempre sujeta a criterio profesional.",
  },
  {
    title: "Redacción jurídica",
    text: "Borradores y estructuras de escritos a partir de plantillas y del caso.",
  },
  {
    title: "Referencias normativas",
    text: "Trazabilidad de las referencias utilizadas para facilitar la verificación.",
  },
] as const;

const SOURCES = [
  "Biblioteca y Archivo Central del Congreso Nacional (BACN)",
  "Corte Suprema de Justicia",
  "Poder Judicial",
  "Gaceta Oficial",
  "Portal de la Presidencia de la República",
  "Instituciones públicas y organismos oficiales pertinentes",
] as const;

function InteligenciaPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Inteligencia jurídica"
        title="Criterio jurídico asistido, orientado al Paraguay"
        lead="El ecosistema LXS integra capacidades de investigación, análisis y redacción jurídica con una orientación exclusiva al marco normativo de la República del Paraguay."
      >
        <Link to="/solicitar-demostracion" className="lxs-btn lxs-btn-gold">
          Conocer en una demostración
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <Link
          to="/aplicaciones/$slug"
          params={{ slug: "corporate-gold" }}
          className="lxs-btn lxs-btn-ghost"
        >
          Ver Corporate Gold
        </Link>
      </PageHero>

      <section className="lxs-section lxs-section-tight">
        <SectionHead
          kicker="Capacidades"
          title="Qué cubre la inteligencia jurídica LXS"
          subtitle="Las capacidades se desarrollan por etapas y se documentan con su estado real. No se presentan como operativas antes de estar verificadas."
        />
        <div className="lxs-cards">
          {CAPABILITIES.map((capability) => (
            <article key={capability.title} className="lxs-card reveal">
              <h3>{capability.title}</h3>
              <p>{capability.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="lxs-section lxs-section-tight">
        <div className="lxs-split">
          <article className="lxs-about-card reveal">
            <div className="lxs-criterion-label">
              <BookOpen size={18} aria-hidden="true" />
              Fuentes de referencia
            </div>
            <h2>Fuentes oficiales consideradas</h2>
            <p>
              La orientación del ecosistema es compatible con el marco jurídico paraguayo y toma como
              referencia instituciones y publicaciones oficiales:
            </p>
            <ul className="lxs-bullet-list">
              {SOURCES.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          </article>

          <aside className="lxs-criterion reveal">
            <div className="lxs-criterion-label">
              <Scale size={18} aria-hidden="true" />
              Límites y transparencia
            </div>
            <ul>
              <li>No inventamos documentos, legislación, jurisprudencia ni enlaces oficiales.</li>
              <li>
                No afirmamos que exista una base jurídica completa ni una actualización automática
                mientras esa infraestructura no esté implementada y verificada.
              </li>
              <li>
                Las respuestas asistidas por IA son orientativas y requieren verificación obligatoria
                por un abogado matriculado.
              </li>
              <li>
                La sección describe capacidades previstas y en desarrollo; no presenta como
                funcionales servicios que todavía no lo son.
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <CtaBand
        title="Vea la inteligencia jurídica en funcionamiento"
        text="En la demostración revisamos las capacidades disponibles, su estado y el modo de verificación de fuentes."
      />
    </SiteShell>
  );
}
