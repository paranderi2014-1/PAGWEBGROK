import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section, Trace } from "@/components/portal/section";
import { useReveal } from "@/components/portal/effects";
import { pageHead } from "@/lib/portal/seo";

export const Route = createFileRoute("/criterio")({
  head: () =>
    pageHead({
      title: "Criterio jurídico y uso responsable de IA · LexIA Paraguay",
      description:
        "Principios de uso responsable de inteligencia artificial en el ecosistema LexIA Paraguay: revisión humana obligatoria, referencia verificable y límites explícitos del sistema.",
      path: "/criterio",
    }),
  component: CriterioPage,
});

const PRINCIPLES = [
  {
    n: "01",
    title: "La persona decide",
    text: "Todo resultado es un insumo. La decisión profesional —firmar, presentar, aconsejar— es humana y no se delega en el sistema.",
  },
  {
    n: "02",
    title: "Sin fuente no hay cita",
    text: "Cuando una respuesta incluye una referencia normativa o jurisprudencial, se muestra su procedencia para que pueda contrastarse. No se generan citas decorativas.",
  },
  {
    n: "03",
    title: "El silencio también informa",
    text: "Si el sistema no encuentra respaldo documental suficiente, debe decirlo. Una respuesta vacía es preferible a una respuesta inventada.",
  },
  {
    n: "04",
    title: "Datos del cliente, privados",
    text: "El contenido de trabajo no se publica, no se comparte con terceros ajenos al ecosistema y no se usa para alimentar respuestas de otros estudios.",
  },
  {
    n: "05",
    title: "Trazabilidad de la operación",
    text: "Cada actuación relevante deja registro: quién consultó, con qué documento y qué decisión se tomó sobre el resultado.",
  },
];

const BOUNDARIES = [
  {
    title: "Lo que el sistema hace",
    items: [
      "Recuperar documentación y referencias antes de redactar",
      "Proponer borradores editables y estructurados",
      "Organizar expedientes, plazos y evidencia",
      "Señalar cuándo el resultado es orientativo",
    ],
  },
  {
    title: "Lo que el sistema no hace",
    items: [
      "Dictaminar sobre el fondo de un caso",
      "Sustituir la firma o el patrocinio profesional",
      "Garantizar el resultado de un proceso",
      "Presentar cifras o certificaciones sin evidencia",
    ],
  },
];

function CriterioPage() {
  useReveal();

  return (
    <>
      <PageHero
        eyebrow="Criterio"
        title={
          <>
            Inteligencia artificial
            <br />
            <span className="serif-accent">con criterio jurídico.</span>
          </>
        }
        lead="El ecosistema asiste el trabajo profesional, no lo reemplaza. Estos cinco principios ordenan cómo se construye cada producto y qué se le promete al usuario."
        trace="LEX · CRITERIO / 05 PRINCIPIOS"
        meta={<Trace>Uso responsable · revisión humana obligatoria</Trace>}
      />

      <Section
        eyebrow="Principios"
        title="Reglas que no se negocian"
        trace="LEX · CRITERIO / PRINCIPIOS"
      >
        <ol className="principle-list">
          {PRINCIPLES.map((principle) => (
            <li key={principle.n}>
              <span className="principle-num">{principle.n}</span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow="Alcance"
        title="Qué puede y qué no puede hacer el sistema"
        trace="LEX · CRITERIO / LÍMITES"
        className="section-tint"
      >
        <div className="boundary-grid">
          {BOUNDARIES.map((block) => (
            <div key={block.title} className="boundary">
              <h3>{block.title}</h3>
              <ul>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="notice">
          <strong>Aviso.</strong> Ninguna respuesta del ecosistema constituye asesoramiento
          jurídico, dictamen ni opinión legal definitiva. La verificación en la fuente oficial y la
          revisión por un profesional matriculado son responsabilidad de quien utiliza la
          herramienta.
        </div>

        <div className="section-cta">
          <Link to="/marco-legal" className="btn btn-line">
            Marco legal y fuentes
          </Link>
          <Link to="/contacto" className="btn btn-line">
            Consultar el criterio
          </Link>
        </div>
      </Section>
    </>
  );
}
