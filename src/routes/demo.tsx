import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section, Trace } from "@/components/portal/section";
import { ContactForm } from "@/components/portal/contact-form";
import { useReveal } from "@/components/portal/effects";
import { pageHead } from "@/lib/portal/seo";

export const Route = createFileRoute("/demo")({
  head: () =>
    pageHead({
      title: "Solicitar demostración · LexIA Paraguay",
      description:
        "Solicite una demostración privada del ecosistema LexIA Paraguay. Sesión guiada con el equipo sobre la operación real de su estudio, sin costo ni contratación.",
      path: "/demo",
    }),
  component: DemoPage,
});

const STEPS = [
  {
    n: "01",
    title: "Solicitud",
    text: "Completá el formulario con el área que querés evaluar: expedientes, contratos, investigación o compliance.",
  },
  {
    n: "02",
    title: "Sesión guiada",
    text: "Coordinamos una demostración privada con el equipo sobre los flujos que realmente usa tu estudio.",
  },
  {
    n: "03",
    title: "Propuesta",
    text: "Recibís el alcance concreto, la modalidad de contratación y qué aplicaciones conviene adoptar primero.",
  },
];

function DemoPage() {
  useReveal();

  return (
    <>
      <PageHero
        eyebrow="Demostración"
        title={
          <>
            Ver el ecosistema
            <br />
            <span className="serif-accent">sobre su operación.</span>
          </>
        }
        lead="Una sesión privada, sin costo y sin compromiso. Evaluamos juntos qué aplicaciones resuelven primero el trabajo diario de su estudio."
        trace="LEX · DEMO / 03 PASOS"
        meta={<Trace>Sin contratación automática</Trace>}
      />

      <Section eyebrow="Cómo funciona" title="Tres pasos, sin sorpresas" trace="LEX · DEMO / PROCESO">
        <ol className="step-list">
          {STEPS.map((step) => (
            <li key={step.n}>
              <span className="step-num">{step.n}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="demo-grid">
          <div className="contact-form-wrap">
            <h2 className="contact-title">Solicitar la demostración</h2>
            <ContactForm intent="demo" />
          </div>
          <aside className="demo-aside">
            <Trace>Antes de enviar</Trace>
            <ul className="detail-list">
              <li>La demostración no genera ningún cobro.</li>
              <li>No se crea una cuenta automáticamente.</li>
              <li>Los datos enviados se usan sólo para coordinar la sesión.</li>
              <li>Si preferís una consulta general, usá el formulario de contacto.</li>
            </ul>
            <Link to="/contacto" className="btn btn-line btn-sm">
              Ir a contacto
            </Link>
          </aside>
        </div>
      </Section>
    </>
  );
}
