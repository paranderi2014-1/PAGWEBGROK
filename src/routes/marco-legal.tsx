import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section, Trace } from "@/components/portal/section";
import { useReveal } from "@/components/portal/effects";
import { pageHead } from "@/lib/portal/seo";

export const Route = createFileRoute("/marco-legal")({
  head: () =>
    pageHead({
      title: "Marco legal y fuentes jurídicas · LexIA Paraguay",
      description:
        "Información institucional sobre las fuentes jurídicas del ecosistema LexIA Paraguay, su trazabilidad y el estado real de la biblioteca jurídica paraguaya.",
      path: "/marco-legal",
    }),
  component: MarcoLegalPage,
});

const SOURCES = [
  {
    name: "BACN",
    detail: "Biblioteca y Archivo del Congreso Nacional",
    use: "Normativa nacional y su texto publicado.",
  },
  {
    name: "Corte Suprema de Justicia",
    detail: "Jurisprudencia y acordadas",
    use: "Criterio judicial y calendario de feriados judiciales.",
  },
  {
    name: "Poder Judicial",
    detail: "Publicaciones y servicios institucionales",
    use: "Referencia procesal y estado de causas cuando el servicio lo permite.",
  },
  {
    name: "Gaceta Oficial",
    detail: "Publicación oficial de actos",
    use: "Verificación de vigencia y publicación de normas.",
  },
];

const TRACEABILITY = [
  "Referencia normativa precisa (ley, artículo, inciso cuando corresponda)",
  "Fecha de la versión consultada y jurisdicción",
  "Fuente y enlace de procedencia",
  "Estado del documento: vigente, modificado o de consulta",
];

function MarcoLegalPage() {
  useReveal();

  return (
    <>
      <PageHero
        eyebrow="Marco legal"
        title={
          <>
            Fuentes oficiales,
            <br />
            <span className="serif-accent">procedencia visible.</span>
          </>
        }
        lead="El ecosistema se construye alrededor de fuentes oficiales paraguayas. Esta página explica qué se prioriza, cómo se conserva la procedencia y qué está efectivamente disponible hoy."
        trace="LEX · MARCO LEGAL / FUENTES"
        meta={<Trace>Contenido informativo · no es asesoramiento</Trace>}
      />

      <Section
        eyebrow="Fuentes"
        title="Qué se prioriza"
        lead="Cuando se incorporan contenidos jurídicos, la prioridad es la fuente oficial. La disponibilidad concreta de cada corpus se informa en la ficha del producto que lo utiliza."
        trace="LEX · MARCO LEGAL / 04 FUENTES"
      >
        <div className="source-grid">
          {SOURCES.map((source) => (
            <article key={source.name} className="source">
              <h3>{source.name}</h3>
              <p className="source-detail">{source.detail}</p>
              <p>{source.use}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Trazabilidad"
        title="Qué acompaña a cada referencia"
        trace="LEX · MARCO LEGAL / TRAZABILIDAD"
        className="section-tint"
      >
        <ul className="detail-list is-wide">
          {TRACEABILITY.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="notice">
          <strong>Estado de la biblioteca jurídica.</strong> La biblioteca documental se encuentra en
          preparación. No se afirma que la totalidad de la legislación o la jurisprudencia esté
          descargada, indexada o actualizada: esa condición se informará producto por producto,
          cuando exista evidencia verificable.
        </div>

        <div className="notice">
          <strong>Integraciones previstas.</strong> La organización documental y las herramientas de
          investigación jurídica previstas para la biblioteca todavía no están conectadas al portal
          público. Su incorporación se anunciará con el alcance real de cada integración.
        </div>
      </Section>

      <Section eyebrow="Aviso" title="Naturaleza del contenido" trace="LEX · MARCO LEGAL / AVISO">
        <p className="prose">
          El contenido de este portal es informativo e institucional. No constituye asesoramiento
          jurídico, no reemplaza la consulta con un profesional matriculado y no crea relación
          profesional alguna. Las referencias normativas y jurisprudenciales deben verificarse
          siempre en la fuente oficial vigente.
        </p>
        <div className="section-cta">
          <Link to="/criterio" className="btn btn-line">
            Criterio jurídico
          </Link>
          <Link to="/privacidad" className="btn btn-line">
            Política de privacidad
          </Link>
        </div>
      </Section>
    </>
  );
}
